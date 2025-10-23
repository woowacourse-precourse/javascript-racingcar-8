import { ERROR, RULE } from '../constants/index.js';

class InputValidator {
  validateCarNamesInput(carNames) {
    const splittedCarNames = carNames.trim().split(',');
    splittedCarNames.forEach((carName) => {
      this.validateEachCarName(carName);
    });
  }

  validateEachCarName(carName) {
    const trimmedCarName = carName.trim();

    if (trimmedCarName === '') {
      throw new Error(ERROR.EMPTY_NAME);
    }

    if (trimmedCarName.length > RULE.MAX_NAME_LENGTH) {
      throw new Error(ERROR.LONG_NAME());
    }
  }
}

export default InputValidator;
