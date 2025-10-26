import { ERROR_MESSAGES, GAME_RULES } from '../constants/index.js';

export const validateCarName = (name) => {
  if (name.trim() === '') {
    throw new Error(ERROR_MESSAGES.EMPTY_CAR_NAME);
  }
};

export const validateCarNameLength = (name) => {
  if (name.length > GAME_RULES.MAX_CAR_NAME_LENGTH) {
    throw new Error(ERROR_MESSAGES.CAR_NAME_TOO_LONG);
  }
};

export const validateDuplicateCarNames = (names) => {
  const uniqueNames = new Set(names);
  if (uniqueNames.size !== names.length) {
    throw new Error(ERROR_MESSAGES.DUPLICATE_CAR_NAME);
  }
};

export const validateCarCount = (names) => {
  if (names.length === 0) {
    throw new Error(ERROR_MESSAGES.NO_CARS);
  }
};

export const validateAttemptCount = (input) => {
  const number = Number(input);
  if (Number.isNaN(number)) {
    throw new Error(ERROR_MESSAGES.INVALID_ATTEMPT_COUNT);
  }
  if (number <= 0 || !Number.isInteger(number)) {
    throw new Error(ERROR_MESSAGES.ATTEMPT_COUNT_NOT_POSITIVE);
  }
};
