import { Random } from '@woowacourse/mission-utils';

import { GAME_CONSTANTS } from '../constant/gameConstants.js';

class Car {
  #carName;
  #steps;

  constructor(carName) {
    this.#carName = carName;
    this.#steps = 0;
  }

  extractRandomNumber() {
    return Random.pickNumberInRange(
      GAME_CONSTANTS.MIN_RANDOM_NUMBER,
      GAME_CONSTANTS.MAX_RANDOM_NUMBER,
    );
  }
  playOneGame(num) {
    if (num >= GAME_CONSTANTS.MOVE_THRESHOLD) this.#steps++;
  }

  getCarName() {
    return this.#carName;
  }
  getSteps() {
    return this.#steps;
  }
}

export default Car;
