import ErrorMessages from '../constant/Error.js';

export default class Car {
  constructor(name) {
    Car.validateName(name);
    this.name = name;
    this.position = 0;
  }

  static validateName(name) {
    if (!name || name.trim().length === 0) {
      throw new Error(ErrorMessages.EMPTY_CAR_NAME);
    }
    if (name.length > 5) {
      throw new Error(ErrorMessages.LONG_CAR_NAME);
    }
  }

  move() {
    this.position += 1;
  }

  getPosition() {
    return this.position;
  }

  getName() {
    return this.name;
  }
}
