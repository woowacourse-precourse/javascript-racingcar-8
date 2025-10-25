import { MissionUtils } from '@woowacourse/mission-utils';
import Car from '../domain/Car.js';

const RANDOM_MIN = 0;
const RANDOM_MAX = 9;

class RacingGame {
  constructor(carNames) {
    this.cars = carNames.map((name) => new Car(name));
  }

  play() {
    this.cars.forEach((car) => {
      const randomNum = MissionUtils.Random.pickNumberInRange(
        RANDOM_MIN,
        RANDOM_MAX,
      );
      car.move(randomNum);
    });
  }

  getCars() {
    return this.cars;
  }

  getWinners() {
    const maxNum = Math.max(...this.cars.map((car) => car.getPosition()));
    return this.cars
      .filter((car) => car.getPosition() === maxNum)
      .map((car) => car.getName());
  }
}
export default RacingGame;
