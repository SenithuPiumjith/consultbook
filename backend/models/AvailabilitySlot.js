const mongoose = require('mongoose');
const {
  isValidDateString,
  isValidTimeString,
  validateTimeRange,
  computeStartAt,
} = require('../utils/dateTime');

const availabilitySlotSchema = new mongoose.Schema(
  {
    lecturerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'Lecturer reference is required'],
    },
    date: {
      type: String,
      required: [true, 'Date is required'],
      trim: true,
      validate: {
        validator: isValidDateString,
        message: 'Date must be a valid calendar date in YYYY-MM-DD format',
      },
    },
    startTime: {
      type: String,
      required: [true, 'Start time is required'],
      trim: true,
      validate: {
        validator: isValidTimeString,
        message: 'Start time must be in 24-hour HH:mm format',
      },
    },
    endTime: {
      type: String,
      required: [true, 'End time is required'],
      trim: true,
      validate: {
        validator: isValidTimeString,
        message: 'End time must be in 24-hour HH:mm format',
      },
    },
    startAt: {
      type: Date,
      required: [true, 'Computed startAt timestamp is required'],
    },
    availabilityStatus: {
      type: String,
      required: true,
      enum: {
        values: ['Available', 'Booked'],
        message: 'Availability status must be Available or Booked',
      },
      default: 'Available',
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

availabilitySlotSchema.index({ lecturerId: 1, startAt: 1 });

availabilitySlotSchema.pre('validate', function computeSlotStartAndValidate(next) {
  if (this.date && this.startTime) {
    const computed = computeStartAt(this.date, this.startTime);
    if (computed) {
      this.startAt = computed;
    }
  }

  if (this.startTime && this.endTime && isValidTimeString(this.startTime) && isValidTimeString(this.endTime)) {
    const rangeCheck = validateTimeRange(this.startTime, this.endTime);
    if (!rangeCheck.valid) {
      this.invalidate('endTime', rangeCheck.message);
    }
  }

  next();
});

module.exports =
  mongoose.models.AvailabilitySlot ||
  mongoose.model('AvailabilitySlot', availabilitySlotSchema);
