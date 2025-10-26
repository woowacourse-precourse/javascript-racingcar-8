import { MissionUtils } from '@woowacourse/mission-utils';

const RANDOM_MIN = 0;
const RANDOM_MAX = 9;
const MOVE_THRESHOLD = 4;

class Car {
  constructor(name) {
    this.name = name;
    this.position = 0;
  }

  attemptMove() {
    const randomValue = MissionUtils.Random.pickNumberInRange(RANDOM_MIN, RANDOM_MAX);
    if (randomValue >= MOVE_THRESHOLD) {
      this.move();
    }
  }

  move() {
    this.position += 1;
  }

  getName() {
    return this.name;
  }

  getPosition() {
    return this.position;
  }
}

export default Car;
