import { ERROR, RULE } from '../constants/index.js';

class InputValidator {
  static validateCarNames(carNames) {
    carNames.forEach((carName) => {
      this.validateEachCarName(carName);
    });
  }

  static validateEachCarName(carName) {
    const trimmedCarName = carName.trim();

    if (trimmedCarName === '') {
      throw new Error(ERROR.EMPTY_NAME);
    }

    if (trimmedCarName.length > RULE.MAX_NAME_LENGTH) {
      throw new Error(ERROR.LONG_NAME());
    }
  }

  static validateAttemptCount(raw) {
    if (!/^[+-]?\d+$/.test(raw)) {
      throw new Error(ERROR.ATTEMPTS_NOT_POSITIVE_INTEGER);
    }

    const num = Number(raw);

    if (num <= 0) {
      throw new Error(ERROR.ATTEMPTS_NOT_POSITIVE_INTEGER);
    }
  }
}

export default InputValidator;
