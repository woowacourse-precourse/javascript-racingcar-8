import ERROR_MESSAGES from '../constants/errorMessages.js';
import RACE_CONFIG from '../constants/raceConfig.js';

export function validateNameLength(carName) {
  if (carName.length > RACE_CONFIG.MAX_CAR_NAME_LENGTH) {
    throw new Error(ERROR_MESSAGES.NAME_TOO_LONG);
  }
  if (carName.length === 0) {
    throw new Error(ERROR_MESSAGES.NAME_EMPTY);
  }
}

export function validateNameListFormat(rawNames) {
  const VALID_NAME_LIST_PATTERN = /^[^,]+(,[^,]+)*$/;

  if (!VALID_NAME_LIST_PATTERN.test(rawNames)) {
    throw new Error(ERROR_MESSAGES.NAME_LIST_FORMAT_INVALID);
  }
}

export function validateNameDuplication(carNames) {
  if (new Set(carNames).size !== carNames.length) {
    throw new Error(ERROR_MESSAGES.NAME_DUPLICATED);
  }
}

export function validateNumericValue(attemptInput) {
  if (attemptInput === '') {
    throw new Error(ERROR_MESSAGES.ATTEMPT_COUNT_EMPTY);
  }
  if (isNaN(attemptInput)) {
    throw new Error(ERROR_MESSAGES.ATTEMPT_COUNT_NON_NUMERIC);
  }
}

export function validatePositiveInteger(number) {
  if (number <= 0) {
    throw new Error(ERROR_MESSAGES.ATTEMPT_COUNT_NOT_POSITIVE);
  }
  if (!Number.isInteger(number)) {
    throw new Error(ERROR_MESSAGES.ATTEMPT_COUNT_NOT_INTEGER);
  }
}
