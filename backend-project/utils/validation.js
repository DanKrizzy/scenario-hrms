const USERNAME_REGEX = /^[A-Za-z]+$/;
const PASSWORD_REGEX =
  /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?]).{8,}$/;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_REGEX = /^\+?[0-9]{7,15}$/;
const GENDER_VALUES = ["Male", "Female", "Other", "Non-binary"];
const STATUS_VALUES = [
  "on leave",
  "left",
  "blacklisted",
  "deceased",
  "on mission",
];

export const validateUsername = (username) => {
  if (!username || typeof username !== "string" || !username.trim()) {
    return "Username is required";
  }
  if (!USERNAME_REGEX.test(username.trim())) {
    return "Username must contain letters only (no numbers or special characters)";
  }
  if (username.trim().length < 3) {
    return "Username must be at least 3 characters";
  }
  return null;
};

export const validatePassword = (password) => {
  if (!password || typeof password !== "string") {
    return "Password is required";
  }
  if (!PASSWORD_REGEX.test(password)) {
    return "Password must be at least 8 characters with uppercase, lowercase, number, and special character";
  }
  return null;
};

export const validateRequiredString = (value, fieldName) => {
  if (!value || typeof value !== "string" || !value.trim()) {
    return `${fieldName} is required`;
  }
  return null;
};

export const validateEmail = (email) => {
  if (!email || typeof email !== "string" || !email.trim()) {
    return "Email is required";
  }
  if (!EMAIL_REGEX.test(email.trim())) {
    return "Invalid email format";
  }
  return null;
};

export const validatePhone = (phone) => {
  if (!phone || typeof phone !== "string" || !phone.trim()) {
    return "Telephone is required";
  }
  if (!PHONE_REGEX.test(phone.trim())) {
    return "Telephone must contain only digits and may include an optional leading +";
  }
  return null;
};

export const validateGender = (value) => {
  if (!value || typeof value !== "string") {
    return "Gender is required";
  }
  if (!GENDER_VALUES.includes(value)) {
    return `Gender must be one of: ${GENDER_VALUES.join(", ")}`;
  }
  return null;
};

export const validateStatus = (value) => {
  if (!value || typeof value !== "string") {
    return "Employee status is required";
  }
  if (!STATUS_VALUES.includes(value)) {
    return `Employee status must be one of: ${STATUS_VALUES.join(", ")}`;
  }
  return null;
};

export const validatePositiveNumber = (value, fieldName) => {
  const num = Number(value);
  if (Number.isNaN(num) || num <= 0) {
    return `${fieldName} must be a positive number`;
  }
  return null;
};

export const validateNonNegativeNumber = (value, fieldName) => {
  const num = Number(value);
  if (Number.isNaN(num) || num < 0) {
    return `${fieldName} must be zero or greater`;
  }
  return null;
};

export const validateDate = (value, fieldName = "Date") => {
  if (!value) {
    return `${fieldName} is required`;
  }
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) {
    return `${fieldName} is invalid`;
  }
  return null;
};
