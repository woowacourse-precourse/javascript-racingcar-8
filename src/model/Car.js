import { ERROR_MESSAGES } from '../constants/error.js';

class Car {
  constructor(name) {
    Car.validateName(name);
    this.name = name;
    this.moveCount = 0;
  }

  static validateName(name) {
    if (!name || name.trim() === '') {
      throw Error(ERROR_MESSAGES.INPUT_EMPTY_CARNAME);
    }
    if (name.length > 5) {
      throw Error(ERROR_MESSAGES.OVERFLOW_NAME);
    }
  }

  move() {
    this.moveCount += 1;
  }
}

export default Car;
