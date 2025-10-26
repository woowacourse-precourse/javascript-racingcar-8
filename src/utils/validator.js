import { ERROR_MESSAGES } from '../constants/error.js';

export function isEmpty(string) {
  return !string || string.trim() === '';
}

export function validateCarName(name) {
  if (isEmpty(name)) {
    throw Error(ERROR_MESSAGES.INPUT_EMPTY_CARNAME);
  }
  if (name.length > 5) {
    throw Error(ERROR_MESSAGES.OVERFLOW_NAME);
  }
  return name;
}

export function validateCarNames(carNames) {
  carNames.forEach((name) => validateCarName(name));
  return carNames;
}

export function validateTryCount(tryCount) {
  if (!Number.isInteger(tryCount) || tryCount <= 0) {
    throw Error(ERROR_MESSAGES.INVALID_NUMBER);
  }
  return tryCount;
}
