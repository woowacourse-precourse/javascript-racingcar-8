import { ERROR_MESSAGES, ERROR_PREFIX } from "./constants.js";

export const validateEmptyValue = (value) => {
  if (value.trim() === "")
    throw new Error(`${ERROR_PREFIX} ${ERROR_MESSAGES.EMPTY_VALUE}`);
};

export const validateMaxLength = (value, maxLength = 100) => {
  if (value.length > maxLength)
    throw new Error(`${ERROR_PREFIX} ${ERROR_MESSAGES.EXCEED_MAX_LENGTH}`);
};

export const validatePositiveInteger = (number) => {
  if (number < 1)
    throw new Error(`${ERROR_PREFIX} ${ERROR_MESSAGES.NOT_POSITIVE_INTEGER}`);
};

export const validateNumber = (number) => {
  if (isNaN(number))
    throw new Error(`${ERROR_PREFIX} ${ERROR_MESSAGES.NOT_NUMBER}`);
};
