import { validateNameLength } from '../utils/validators.js';

class Car {
  #name;
  #distance;

  constructor(name) {
    validateNameLength(name);
    this.#name = name;
    this.#distance = 0;
  }

  move() {
    this.#distance += 1;
  }

  getName() {
    return this.#name;
  }

  getDistance() {
    return this.#distance;
  }
}

export default Car;
