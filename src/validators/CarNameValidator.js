import { ERROR_MESSAGES } from '../constants/messages.js';

class CarNameValidator {
  static validateInput(input) {
    if (input.length > 500) {
      throw new Error(ERROR_MESSAGES.LONG_INPUT);
    }
  }

  static validateCarNames(carNames) {
    this.validateEmpty(carNames);
    this.validateLength(carNames);
    this.validateDuplicate(carNames);
  }

  static validateEmpty(carNames) {
    if (carNames.some((name) => name.trim() === '')) {
      throw new Error(ERROR_MESSAGES.EMPTY_NAME);
    }
  }

  static validateLength(carNames) {
    if (carNames.some((name) => name.length > 5)) {
      throw new Error(ERROR_MESSAGES.NAME_TOO_LONG);
    }
  }

  static validateDuplicate(carNames) {
    if (new Set(carNames).size !== carNames.length) {
      throw new Error(ERROR_MESSAGES.DUPLICATE_NAME);
    }
  }
}

export default CarNameValidator;
