const SRI_LANKA_OFFSET = '+05:30';
const DATE_REGEX = /^\d{4}-\d{2}-\d{2}$/;
const TIME_REGEX = /^(?:[01]\d|2[0-3]):[0-5]\d$/;

function isValidDateString(dateStr) {
  if (typeof dateStr !== 'string' || !DATE_REGEX.test(dateStr)) {
    return false;
  }
  const [year, month, day] = dateStr.split('-').map(Number);
  const parsed = new Date(Date.UTC(year, month - 1, day));
  return (
    parsed.getUTCFullYear() === year &&
    parsed.getUTCMonth() === month - 1 &&
    parsed.getUTCDate() === day
  );
}

function isValidTimeString(timeStr) {
  return typeof timeStr === 'string' && TIME_REGEX.test(timeStr);
}

function timeToMinutes(timeStr) {
  if (!isValidTimeString(timeStr)) {
    return null;
  }
  const [hours, minutes] = timeStr.split(':').map(Number);
  return hours * 60 + minutes;
}

function getDurationMinutes(startTime, endTime) {
  const startMin = timeToMinutes(startTime);
  const endMin = timeToMinutes(endTime);
  if (startMin === null || endMin === null) {
    return null;
  }
  return endMin - startMin;
}

function validateTimeRange(startTime, endTime, { minMinutes = 15, maxMinutes = 120 } = {}) {
  if (!isValidTimeString(startTime)) {
    return { valid: false, message: 'startTime must be in 24-hour HH:mm format' };
  }
  if (!isValidTimeString(endTime)) {
    return { valid: false, message: 'endTime must be in 24-hour HH:mm format' };
  }
  const duration = getDurationMinutes(startTime, endTime);
  if (duration <= 0) {
    return { valid: false, message: 'endTime must be after startTime' };
  }
  if (duration < minMinutes || duration > maxMinutes) {
    return {
      valid: false,
      message: `Slot duration must be between ${minMinutes} and ${maxMinutes} minutes`,
    };
  }
  return { valid: true, duration };
}

/**
 * Computes a UTC Date representing the given Sri Lanka local date and time (+05:30).
 */
function computeStartAt(dateStr, timeStr) {
  if (!isValidDateString(dateStr) || !isValidTimeString(timeStr)) {
    return null;
  }
  const parsed = new Date(`${dateStr}T${timeStr}:00${SRI_LANKA_OFFSET}`);
  return Number.isNaN(parsed.getTime()) ? null : parsed;
}

function isFutureStartAt(startAt, now = new Date()) {
  if (!(startAt instanceof Date) || Number.isNaN(startAt.getTime())) {
    return false;
  }
  return startAt.getTime() > now.getTime();
}

/**
 * Checks whether two [start, end) HH:mm intervals overlap.
 * Adjacent slots (e.g. 09:00-09:30 and 09:30-10:00) do NOT overlap.
 */
function rangesOverlap(startA, endA, startB, endB) {
  const aStart = timeToMinutes(startA);
  const aEnd = timeToMinutes(endA);
  const bStart = timeToMinutes(startB);
  const bEnd = timeToMinutes(endB);
  if (aStart === null || aEnd === null || bStart === null || bEnd === null) {
    return false;
  }
  return aStart < bEnd && bStart < aEnd;
}

module.exports = {
  SRI_LANKA_OFFSET,
  DATE_REGEX,
  TIME_REGEX,
  isValidDateString,
  isValidTimeString,
  timeToMinutes,
  getDurationMinutes,
  validateTimeRange,
  computeStartAt,
  isFutureStartAt,
  rangesOverlap,
};
