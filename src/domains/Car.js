import { validateNameLength } from '../utils/validators.js';

class Car {
  #name;
  #position;

  constructor(name) {
    validateNameLength(name);
    this.#name = name;
    this.#position = 0;
  }

  move() {
    this.#position += 1;
  }

  getName() {
    return this.#name;
  }

  getPosition() {
    return this.#position;
  }
}

export default Car;
