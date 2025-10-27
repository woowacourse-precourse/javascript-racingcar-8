import { ERROR_MESSAGES } from "../constants/messages.js";

export const validateCarName = (name) => {
  if (name.length === 0) {
    throw new Error(ERROR_MESSAGES.EMPTY_NAME);
  }
  if (name.length > 5) {
    throw new Error(ERROR_MESSAGES.NAME_TOO_LONG);
  }
  if (!/^[A-Za-z]+$/.test(name)) {
    throw new Error(ERROR_MESSAGES.INVALID_NAME_FORMAT);
  }
};

export const validateCarNames = (carNames) => {
  carNames.forEach((name) => validateCarName(name));
};

export const validateTryCount = (input) => {
  const count = Number(input);
  if (Number.isNaN(count)) {
    throw new Error(ERROR_MESSAGES.INVALID_TRY_COUNT);
  }
  if (!Number.isInteger(count) || count < 1) {
    throw new Error(ERROR_MESSAGES.INVALID_TRY_COUNT);
  }
  if (/\s/.test(input)) {
    throw new Error(ERROR_MESSAGES.INVALID_TRY_COUNT);
  }
};
