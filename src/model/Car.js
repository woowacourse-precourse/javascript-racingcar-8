import { Random } from '@woowacourse/mission-utils';

class Car {
  #carName;
  #steps;

  constructor(carName) {
    this.#carName = carName;
    this.#steps = 0;
  }

  extractRandomNumber() {
    return Random.pickNumberInRange(0, 9);
  }
  playOneGame(num) {
    if (num >= 4) this.#steps++;
  }

  getCarName() {
    return this.#carName;
  }
  getSteps() {
    return this.#steps;
  }
}

export default Car;
