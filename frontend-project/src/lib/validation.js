const USERNAME_REGEX = /^[A-Za-z]+$/;
const PASSWORD_REGEX =
  /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^\w\s]).{8,}$/;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_REGEX = /^\+?[0-9]{7,15}$/;

export const validateUsername = (username) => {
  if (!username?.trim()) return "Username is required";
  if (!USERNAME_REGEX.test(username.trim())) {
    return "Username must contain letters only";
  }
  if (username.trim().length < 3) return "Username must be at least 3 characters";
  return "";
};

export const validatePassword = (password) => {
  if (!password) return "Password is required";
  if (!PASSWORD_REGEX.test(password)) {
    return "Use 8+ characters with uppercase, lowercase, number, and special character";
  }
  return "";
};

export const validateEmail = (value, fieldName = "Email") => {
  if (!value?.trim()) return `${fieldName} is required`;
  if (!EMAIL_REGEX.test(value.trim())) return `${fieldName} is invalid`;
  return "";
};

export const validatePhone = (value, fieldName = "Telephone") => {
  if (!value?.trim()) return `${fieldName} is required`;
  if (!PHONE_REGEX.test(value.trim())) {
    return `${fieldName} must include only digits and may start with +`;
  }
  return "";
};

export const validateRequired = (value, fieldName) => {
  if (value === undefined || value === null || String(value).trim() === "") {
    return `${fieldName} is required`;
  }
  return "";
};

export const validatePositiveNumber = (value, fieldName) => {
  const num = Number(value);
  if (Number.isNaN(num) || num <= 0) return `${fieldName} must be greater than zero`;
  return "";
};

export const validateNonNegativeNumber = (value, fieldName) => {
  const num = Number(value);
  if (Number.isNaN(num) || num < 0) return `${fieldName} must be zero or greater`;
  return "";
};

export const validateDate = (value, fieldName = "Date") => {
  if (!value) return `${fieldName} is required`;
  if (Number.isNaN(new Date(value).getTime())) return `${fieldName} is invalid`;
  return "";
};

export const runValidators = (rules) => {
  const errors = {};
  let isValid = true;
  for (const [field, message] of Object.entries(rules)) {
    if (message) {
      errors[field] = message;
      isValid = false;
    }
  }
  return { isValid, errors };
};
