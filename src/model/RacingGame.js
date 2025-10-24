import { Random } from '@woowacourse/mission-utils';

class RacingGame {
  constructor(cars, rounds) {
    this.cars = cars;
    this.rounds = rounds;
  }

  runRound() {
    this.cars.forEach((car) => car.move(Random.pickNumberInRange(0, 9)));
  }
}

export default RacingGame;
