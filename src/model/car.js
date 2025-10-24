import { GAME_CONFIG } from '../constants/gameConstants.js';

class Car {
  #name;
  #position;

  constructor(name, position = 0) {
    this.#name = name;
    this.#position = position;
  }

  move(randomValue) {
    if (this.#shouldMove(randomValue)) {
      return new Car(this.#name, this.#position + 1);
    }
    return new Car(this.#name, this.#position);
  }

  #shouldMove(randomValue) {
    return randomValue >= GAME_CONFIG.MOVE_THRESHOLD;
  }

  getName() {
    return this.#name;
  }

  getPosition() {
    return this.#position;
  }
}

export default Car;
