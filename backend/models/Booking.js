const mongoose = require('mongoose');
const { isValidDateString, isValidTimeString } = require('../utils/dateTime');

const bookingSchema = new mongoose.Schema(
  {
    studentId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'Student reference is required'],
    },
    lecturerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'Lecturer reference is required'],
    },
    availabilitySlotId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'AvailabilitySlot',
      required: [true, 'Availability slot reference is required'],
    },
    slotDate: {
      type: String,
      required: [true, 'Slot date snapshot is required'],
      trim: true,
      validate: {
        validator: isValidDateString,
        message: 'slotDate must be a valid calendar date in YYYY-MM-DD format',
      },
    },
    startTime: {
      type: String,
      required: [true, 'Start time snapshot is required'],
      trim: true,
      validate: {
        validator: isValidTimeString,
        message: 'startTime must be in 24-hour HH:mm format',
      },
    },
    endTime: {
      type: String,
      required: [true, 'End time snapshot is required'],
      trim: true,
      validate: {
        validator: isValidTimeString,
        message: 'endTime must be in 24-hour HH:mm format',
      },
    },
    startAt: {
      type: Date,
      required: [true, 'Slot startAt snapshot is required'],
    },
    consultationReason: {
      type: String,
      required: [true, 'Consultation reason is required'],
      trim: true,
      minlength: [10, 'Consultation reason must be at least 10 characters'],
      maxlength: [300, 'Consultation reason must be at most 300 characters'],
    },
    bookingStatus: {
      type: String,
      required: true,
      enum: {
        values: ['Pending', 'Approved', 'Rejected', 'Cancelled'],
        message: 'Booking status must be Pending, Approved, Rejected, or Cancelled',
      },
      default: 'Pending',
    },
    lecturerNote: {
      type: String,
      default: '',
      trim: true,
      maxlength: [300, 'Lecturer note must be at most 300 characters'],
    },
    isActive: {
      type: Boolean,
      required: true,
      default: true,
    },
    isDeleted: {
      type: Boolean,
      required: true,
      default: false,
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

bookingSchema.index(
  { availabilitySlotId: 1 },
  { unique: true, partialFilterExpression: { isActive: true } }
);
bookingSchema.index({ studentId: 1, startAt: -1 });
bookingSchema.index({ lecturerId: 1, startAt: 1 });

module.exports = mongoose.models.Booking || mongoose.model('Booking', bookingSchema);
