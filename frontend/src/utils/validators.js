export const isEmail = (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(value || '').trim());

export const strongPassword = (value) => {
  const v = String(value || '');
  return v.length >= 8 && /[A-Za-z]/.test(v) && /\d/.test(v);
};

export const isValidFullName = (value) => {
  const len = String(value || '').trim().length;
  return len >= 2 && len <= 80;
};

export const isValidReason = (value) => {
  const len = String(value || '').trim().length;
  return len >= 10 && len <= 300;
};
