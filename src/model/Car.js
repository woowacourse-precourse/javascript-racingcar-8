import { Random } from '@woowacourse/mission-utils';

class Car {
  carName;
  steps;

  constructor(carName, steps) {
    this.carName = carName;
    this.steps = steps;
  }

  extractRandomNumber() {
    return Random.pickNumberInRange(0, 9);
  }
  playOneGame(num) {
    if (num >= 4) this.steps++;
  }
}

export default Car;
