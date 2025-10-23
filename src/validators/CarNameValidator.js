import { ERROR_MESSAGES } from '../constants/messages.js';
import { parseCarNames } from '../utils/parser.js';

class CarNameValidator {
  static isEmpty(name) {
    return name.trim() === '';
  }

  static isTooLongInput(input) {
    return input.length > 500;
  }

  static isTooLongName(name) {
    return name.length > 5;
  }

  static hasDuplicateNames(names) {
    return new Set(names).size !== names.length;
  }

  static getCarCount(input) {
    const carNames = parseCarNames(input);
    return carNames.length;
  }

  static validateCarNames(input) {
    if (this.isTooLongInput(input)) {
      throw new Error(ERROR_MESSAGES.LONG_INPUT);
    }

    const carNames = parseCarNames(input);

    if (carNames.some((name) => this.isEmpty(name))) {
      throw new Error(ERROR_MESSAGES.EMPTY_NAME);
    }
    if (carNames.some((name) => this.isTooLongName(name))) {
      throw new Error(ERROR_MESSAGES.NAME_TOO_LONG);
    }
    if (this.hasDuplicateNames(carNames)) {
      throw new Error(ERROR_MESSAGES.DUPLICATE_NAME);
    }
  }
}
export default CarNameValidator;
