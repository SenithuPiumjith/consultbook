const User = require('../models/User');
const LecturerProfile = require('../models/LecturerProfile');

function escapeRegex(value) {
  return String(value).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function buildSortStage(sortKey) {
  switch (sortKey) {
    case 'department':
      return { department: 1, 'user.fullName': 1 };
    case 'newest':
      return { createdAt: -1 };
    case 'name':
    default:
      return { 'user.fullName': 1 };
  }
}

/**
 * GET /api/lecturers
 * Search, filter, sort, and paginate active lecturer profiles.
 */
async function listLecturers(req, res, next) {
  try {
    const search = typeof req.query.search === 'string' ? req.query.search.trim() : '';
    const department =
      typeof req.query.department === 'string' ? req.query.department.trim() : '';
    const faculty = typeof req.query.faculty === 'string' ? req.query.faculty.trim() : '';
    const sortKey = typeof req.query.sort === 'string' ? req.query.sort.trim() : 'name';

    const page = Math.max(1, Number.parseInt(req.query.page, 10) || 1);
    const limit = Math.min(50, Math.max(1, Number.parseInt(req.query.limit, 10) || 10));
    const skip = (page - 1) * limit;

    const profileMatch = {};
    if (department) {
      profileMatch.department = new RegExp(`^${escapeRegex(department)}$`, 'i');
    }
    if (faculty) {
      profileMatch.faculty = new RegExp(`^${escapeRegex(faculty)}$`, 'i');
    }

    const pipeline = [
      { $match: profileMatch },
      {
        $lookup: {
          from: 'users',
          localField: 'userId',
          foreignField: '_id',
          as: 'user',
        },
      },
      { $unwind: '$user' },
      {
        $match: {
          'user.role': 'lecturer',
          'user.isActive': true,
        },
      },
    ];

    if (search) {
      const safeRegex = new RegExp(escapeRegex(search), 'i');
      pipeline.push({
        $match: {
          $or: [
            { 'user.fullName': safeRegex },
            { department: safeRegex },
            { faculty: safeRegex },
            { specialization: safeRegex },
          ],
        },
      });
    }

    pipeline.push({
      $facet: {
        items: [
          { $sort: buildSortStage(sortKey) },
          { $skip: skip },
          { $limit: limit },
          {
            $project: {
              _id: 1,
              userId: 1,
              department: 1,
              faculty: 1,
              specialization: 1,
              officeLocation: 1,
              bio: 1,
              createdAt: 1,
              updatedAt: 1,
              user: {
                _id: '$user._id',
                fullName: '$user.fullName',
                email: '$user.email',
                role: '$user.role',
                isActive: '$user.isActive',
              },
            },
          },
        ],
        totalCount: [{ $count: 'count' }],
      },
    });

    const [result] = await LecturerProfile.aggregate(pipeline);
    const items = result?.items || [];
    const total = result?.totalCount?.[0]?.count || 0;
    const pages = Math.max(1, Math.ceil(total / limit));

    return res.status(200).json({
      success: true,
      data: items,
      pagination: { page, limit, total, pages },
    });
  } catch (err) {
    return next(err);
  }
}

/**
 * GET /api/lecturers/filters
 * Returns distinct non-empty departments and faculties for active lecturers.
 */
async function getLecturerFilters(req, res, next) {
  try {
    const activeLecturers = await User.find({ role: 'lecturer', isActive: true })
      .select('_id')
      .lean();
    const activeIds = activeLecturers.map((u) => u._id);

    const [departments, faculties] = await Promise.all([
      LecturerProfile.distinct('department', {
        userId: { $in: activeIds },
        department: { $ne: '' },
      }),
      LecturerProfile.distinct('faculty', {
        userId: { $in: activeIds },
        faculty: { $ne: '' },
      }),
    ]);

    return res.status(200).json({
      success: true,
      data: {
        departments: departments.sort((a, b) => a.localeCompare(b)),
        faculties: faculties.sort((a, b) => a.localeCompare(b)),
      },
    });
  } catch (err) {
    return next(err);
  }
}

/**
 * GET /api/lecturers/me
 * Returns the authenticated lecturer's own profile.
 */
async function getMyLecturerProfile(req, res, next) {
  try {
    const profile = await LecturerProfile.findOne({ userId: req.user._id }).populate(
      'userId',
      'fullName email role isActive'
    );

    if (!profile) {
      return res.status(404).json({
        success: false,
        message: 'Lecturer profile not found',
      });
    }

    return res.status(200).json({
      success: true,
      data: profile,
    });
  } catch (err) {
    return next(err);
  }
}

function pickProfileUpdates(body) {
  const allowedFields = [
    'department',
    'faculty',
    'specialization',
    'officeLocation',
    'bio',
  ];
  const updates = {};
  for (const field of allowedFields) {
    if (body[field] !== undefined) {
      updates[field] = String(body[field]).trim();
    }
  }
  return updates;
}

/**
 * PUT /api/lecturers/me
 * Updates (or creates if missing) the authenticated lecturer's own profile.
 */
async function updateMyLecturerProfile(req, res, next) {
  try {
    const updates = pickProfileUpdates(req.body);
    const profile = await LecturerProfile.findOneAndUpdate(
      { userId: req.user._id },
      { $set: updates, $setOnInsert: { userId: req.user._id } },
      { new: true, upsert: true, runValidators: true, setDefaultsOnInsert: true }
    ).populate('userId', 'fullName email role isActive');

    return res.status(200).json({
      success: true,
      data: profile,
    });
  } catch (err) {
    return next(err);
  }
}

/**
 * GET /api/lecturers/:id
 * Returns a single active lecturer's profile by userId.
 */
async function getLecturerById(req, res, next) {
  try {
    const lecturerUser = await User.findOne({
      _id: req.params.id,
      role: 'lecturer',
      isActive: true,
    })
      .select('fullName email role isActive')
      .lean();

    if (!lecturerUser) {
      return res.status(404).json({
        success: false,
        message: 'Lecturer not found',
      });
    }

    const profile = await LecturerProfile.findOne({ userId: req.params.id }).populate(
      'userId',
      'fullName email role isActive'
    );

    if (!profile) {
      return res.status(404).json({
        success: false,
        message: 'Lecturer profile not found',
      });
    }

    return res.status(200).json({
      success: true,
      data: profile,
    });
  } catch (err) {
    return next(err);
  }
}

/**
 * PUT /api/admin/lecturers/:id (exported for Member 01 adminRoutes integration)
 */
async function updateLecturerProfileByAdmin(req, res, next) {
  try {
    const lecturerUser = await User.findOne({
      _id: req.params.id,
      role: 'lecturer',
    }).lean();

    if (!lecturerUser) {
      return res.status(404).json({
        success: false,
        message: 'Lecturer not found',
      });
    }

    const updates = pickProfileUpdates(req.body);
    const profile = await LecturerProfile.findOneAndUpdate(
      { userId: req.params.id },
      { $set: updates, $setOnInsert: { userId: req.params.id } },
      { new: true, upsert: true, runValidators: true, setDefaultsOnInsert: true }
    ).populate('userId', 'fullName email role isActive');

    return res.status(200).json({
      success: true,
      data: profile,
    });
  } catch (err) {
    return next(err);
  }
}

module.exports = {
  listLecturers,
  getLecturerFilters,
  getMyLecturerProfile,
  updateMyLecturerProfile,
  getLecturerById,
  updateLecturerProfileByAdmin,
  escapeRegex,
};
