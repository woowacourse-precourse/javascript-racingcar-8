import { Random } from '@woowacourse/mission-utils';

class RaceStepProcessor {
  static runOneStep(cars) {
    cars.forEach((car) => {
      if (Random.pickNumberInRange(0, 9) >= 4) {
        car.move();
      }
    });
  }
}

export default RaceStepProcessor;
