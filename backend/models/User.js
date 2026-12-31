const mongoose = require('mongoose');
const { hashPassword, comparePassword } = require('../utils/password');

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const userSchema = new mongoose.Schema(
  {
    fullName: {
      type: String,
      required: [true, 'Full name is required'],
      trim: true,
      minlength: [2, 'Full name must be at least 2 characters'],
      maxlength: [80, 'Full name must be at most 80 characters'],
    },
    email: {
      type: String,
      required: [true, 'Email is required'],
      unique: true,
      lowercase: true,
      trim: true,
      match: [EMAIL_REGEX, 'Please provide a valid email address'],
    },
    passwordHash: {
      type: String,
      required: [true, 'Password hash is required'],
      select: false,
    },
    role: {
      type: String,
      required: [true, 'Role is required'],
      enum: {
        values: ['student', 'lecturer', 'admin'],
        message: 'Role must be student, lecturer, or admin',
      },
      default: 'student',
    },
    studentIndexNumber: {
      type: String,
      trim: true,
      maxlength: [20, 'Student index number must be at most 20 characters'],
    },
    isActive: {
      type: Boolean,
      required: true,
      default: true,
    },
  },
  {
    timestamps: true,
    toJSON: {
      transform(doc, ret) {
        delete ret.passwordHash;
        delete ret.__v;
        return ret;
      },
    },
  }
);

userSchema.statics.hashPassword = function hashUserPassword(plainPassword) {
  return hashPassword(plainPassword);
};

userSchema.methods.comparePassword = function compareUserPassword(plainPassword) {
  return comparePassword(plainPassword, this.passwordHash);
};

module.exports = mongoose.models.User || mongoose.model('User', userSchema);
