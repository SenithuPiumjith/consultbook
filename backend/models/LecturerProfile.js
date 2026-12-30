const mongoose = require('mongoose');

const lecturerProfileSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'User reference is required'],
      unique: true,
    },
    department: {
      type: String,
      default: '',
      trim: true,
      maxlength: [80, 'Department must be at most 80 characters'],
    },
    faculty: {
      type: String,
      default: '',
      trim: true,
      maxlength: [80, 'Faculty must be at most 80 characters'],
    },
    specialization: {
      type: String,
      default: '',
      trim: true,
      maxlength: [120, 'Specialization must be at most 120 characters'],
    },
    officeLocation: {
      type: String,
      default: '',
      trim: true,
      maxlength: [80, 'Office location must be at most 80 characters'],
    },
    bio: {
      type: String,
      default: '',
      trim: true,
      maxlength: [500, 'Bio must be at most 500 characters'],
    },
  },
  {
    timestamps: true,
    toJSON: {
      transform(doc, ret) {
        delete ret.__v;
        return ret;
      },
    },
  }
);

module.exports =
  mongoose.models.LecturerProfile ||
  mongoose.model('LecturerProfile', lecturerProfileSchema);
