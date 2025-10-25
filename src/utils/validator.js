import { ERROR_MESSAGES } from '../constants/messages.js';
import { GAME_RULES } from '../constants/gameRules.js';

export function validateCarName(name) {
  if (name.trim() === '') {
    throw new Error(ERROR_MESSAGES.EMPTY_CAR_NAME);
  }
}

export function validateCarNameLength(name) {
  if (name.length > GAME_RULES.MAX_CAR_NAME_LENGTH) {
    throw new Error(ERROR_MESSAGES.CAR_NAME_TOO_LONG);
  }
}

export function validateDuplicateCarNames(names) {
  const uniqueNames = new Set(names);
  if (uniqueNames.size !== names.length) {
    throw new Error(ERROR_MESSAGES.DUPLICATE_CAR_NAME);
  }
}

export function validateAttemptCount(input) {
  const number = Number(input);
  if (Number.isNaN(number)) {
    throw new Error(ERROR_MESSAGES.INVALID_ATTEMPT_COUNT);
  }
  if (number <= 0 || !Number.isInteger(number)) {
    throw new Error(ERROR_MESSAGES.ATTEMPT_COUNT_NOT_POSITIVE);
  }
}
