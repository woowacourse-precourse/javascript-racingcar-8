import { ERROR_MESSAGES } from '../constants/messages.js';

class TryCountValidator {
  static validateTryCount(input) {
    if (this.isEmpty(input)) {
      throw new Error(ERROR_MESSAGES.NO_TRY_COUNT);
    }
    if (this.isContainSpace(input)) {
      throw new Error(ERROR_MESSAGES.CONTAINS_SPACE);
    }
    if (!this.isValidNumber(input)) {
      throw new Error(ERROR_MESSAGES.INVALID_NUMBER);
    }
    if (this.isTooHighNum(input)) {
      throw new Error(ERROR_MESSAGES.NUMBER_TOO_HIGH);
    }
  }

  static isEmpty(input) {
    return input.trim() === '';
  }

  static isContainSpace(value) {
    return /\s/.test(value);
  }

  static isValidNumber(value) {
    return /^[1-9]\d*$/.test(value);
  }

  static isTooHighNum(value) {
    return Number(value) > 1000;
  }
}
export default TryCountValidator;
