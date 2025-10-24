import { ERROR_MESSAGES, GAME_CONFIG } from '../constants/gameConstants.js';

class InputValidator {
  static validateCarNames(input) {
    if (!input || input.trim() === '') {
      throw new Error(ERROR_MESSAGES.EMPTY_CAR_NAME);
    }

    const names = input.split(',').map(name => name.trim());

    names.forEach(name => {
      if (name === '') {
        throw new Error(ERROR_MESSAGES.EMPTY_CAR_NAME);
      }
      if (name.length > GAME_CONFIG.MAX_CAR_NAME_LENGTH) {
        throw new Error(ERROR_MESSAGES.INVALID_CAR_NAME_LENGTH);
      }
    });

    const unique = new Set(names);
    if (unique.size !== names.length) {
      throw new Error(ERROR_MESSAGES.DUPLICATE_CAR_NAME);
    }

    return names;
  }

  static validateAttemptCount(input) {
    if (!input || input.trim() === '') {
      throw new Error(ERROR_MESSAGES.INVALID_ATTEMPT_COUNT_FORMAT);
    }

    const count = Number(input);

    if (Number.isNaN(count) || !Number.isInteger(count)) {
      throw new Error(ERROR_MESSAGES.INVALID_ATTEMPT_COUNT_FORMAT);
    }

    if (count < 1) {
      throw new Error(ERROR_MESSAGES.INVALID_ATTEMPT_COUNT_RANGE);
    }

    return count;
  }
}

export default InputValidator;
