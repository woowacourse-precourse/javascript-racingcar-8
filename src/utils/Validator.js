import ErrorMessages from '../constant/Error.js';

export default class Validator {
  static validateCarNames(names) {
    if (!Array.isArray(names) || names.length === 0) {
      throw new Error(ErrorMessages.MIN_ONE_CAR_NAME_REQUIRED);
    }
    const uniqueNames = new Set(names);
    if (uniqueNames.size !== names.length) {
      throw new Error(ErrorMessages.DUPLICATE_CAR_NAME);
    }
    names.forEach((name) => {
      if (!name || name.trim().length === 0) {
        throw new Error(ErrorMessages.EMPTY_CAR_NAME);
      }
      if (name.length > 5) {
        throw new Error(ErrorMessages.LONG_CAR_NAME);
      }
    });
  }

  static validateAttemptCount(count) {
    if (!Number.isInteger(count)) {
      throw new Error(ErrorMessages.NOT_AN_INTEGER);
    }

    if (count < 1) {
      throw new Error(ErrorMessages.INVALID_ATTEMPT_COUNT);
    }
  }
}
