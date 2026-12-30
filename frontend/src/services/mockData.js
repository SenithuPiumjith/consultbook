/**
 * Mock data aligned with docs/api_contracts.md (v1.0).
 * Used for parallel frontend development while Member 02's backend is in progress.
 * All names, emails, and IDs are fictional placeholders.
 */

export const mockUsers = {
  student: {
    _id: '65a200000000000000000001',
    fullName: 'Sample Student One',
    email: 'student1@example.test',
    role: 'student',
    studentIndexNumber: 'AS2025001',
    isActive: true,
  },
  lecturer: {
    _id: '65a100000000000000000001',
    fullName: 'Dr Sample Lecturer',
    email: 'lecturer1@example.test',
    role: 'lecturer',
    isActive: true,
  },
  admin: {
    _id: '65a000000000000000000001',
    fullName: 'System Admin',
    email: 'admin@example.test',
    role: 'admin',
    isActive: true,
  },
};

export const mockLecturers = [
  {
    userId: '65a100000000000000000001',
    fullName: 'Dr Sample Lecturer',
    department: 'Computer Science',
    faculty: 'Science',
    specialization: 'Databases',
    officeLocation: 'Room 204',
    bio: 'Teaches database systems and full-stack fundamentals.',
  },
  {
    userId: '65a100000000000000000002',
    fullName: 'Dr Demo Physics',
    department: 'Physics',
    faculty: 'Science',
    specialization: 'Electronics',
    officeLocation: 'Room 112',
    bio: 'Available for consultation on lab reports and circuit analysis.',
  },
  {
    userId: '65a100000000000000000003',
    fullName: 'Dr Demo Business',
    department: 'Management',
    faculty: 'Management',
    specialization: 'Project Management',
    officeLocation: 'Room 305',
    bio: 'Advises on agile workflows and group project planning.',
  },
];

export const mockFilters = {
  departments: ['Computer Science', 'Management', 'Physics'],
  faculties: ['Management', 'Science'],
};

export const mockAvailabilitySlots = [
  {
    _id: '65a300000000000000000001',
    lecturerId: '65a100000000000000000001',
    date: '2026-12-30',
    startTime: '09:00',
    endTime: '09:30',
    startAt: '2026-12-30T03:30:00.000Z',
    availabilityStatus: 'Available',
  },
  {
    _id: '65a300000000000000000002',
    lecturerId: '65a100000000000000000001',
    date: '2026-12-30',
    startTime: '10:00',
    endTime: '10:30',
    startAt: '2026-12-30T04:30:00.000Z',
    availabilityStatus: 'Booked',
  },
  {
    _id: '65a300000000000000000003',
    lecturerId: '65a100000000000000000002',
    date: '2026-12-31',
    startTime: '14:00',
    endTime: '14:30',
    startAt: '2026-12-31T08:30:00.000Z',
    availabilityStatus: 'Available',
  },
];

export const mockBookings = [
  {
    _id: '65a400000000000000000001',
    studentId: {
      _id: '65a200000000000000000001',
      fullName: 'Sample Student One',
      email: 'student1@example.test',
      studentIndexNumber: 'AS2025001',
    },
    lecturerId: {
      _id: '65a100000000000000000001',
      fullName: 'Dr Sample Lecturer',
    },
    availabilitySlotId: '65a300000000000000000002',
    slotDate: '2026-12-30',
    startTime: '10:00',
    endTime: '10:30',
    startAt: '2026-12-30T04:30:00.000Z',
    consultationReason: 'Need feedback on our ER diagram and MongoDB schema indexes.',
    bookingStatus: 'Pending',
    lecturerNote: '',
    isActive: true,
    isDeleted: false,
  },
  {
    _id: '65a400000000000000000002',
    studentId: {
      _id: '65a200000000000000000001',
      fullName: 'Sample Student One',
      email: 'student1@example.test',
      studentIndexNumber: 'AS2025001',
    },
    lecturerId: {
      _id: '65a100000000000000000002',
      fullName: 'Dr Demo Physics',
    },
    availabilitySlotId: '65a300000000000000000003',
    slotDate: '2026-12-31',
    startTime: '14:00',
    endTime: '14:30',
    startAt: '2026-12-31T08:30:00.000Z',
    consultationReason: 'Clarify calculations for experiment 04 lab submission.',
    bookingStatus: 'Approved',
    lecturerNote: 'Please bring your lab notebook.',
    isActive: true,
    isDeleted: false,
  },
];

export const mockAdminStats = {
  students: 12,
  lecturers: 3,
  totalBookings: 8,
  byStatus: {
    Pending: 3,
    Approved: 2,
    Rejected: 1,
    Cancelled: 2,
  },
};
