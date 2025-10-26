import { ERROR_MESSAGES } from "../constants/index.js";

const validateNotEmpty = (input) => {
  if (input === "") {
    throw new Error(ERROR_MESSAGES.TRY_COUNT_EMPTY);
  }
};

const validateIsNumber = (input) => {
  if (String(Number(input)) !== input) {
    throw new Error(ERROR_MESSAGES.TRY_COUNT_NOT_NUMBER);
  }
};

const validateNotNegative = (input) => {
  if (Number(input) < 0) {
    throw new Error(ERROR_MESSAGES.TRY_COUNT_NEGATIVE);
  }
};

const validateTryCount = (input) => {
  validateNotEmpty(input);
  validateIsNumber(input);
  validateNotNegative(input);
};

export { validateTryCount };
