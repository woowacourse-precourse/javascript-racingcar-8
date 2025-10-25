import { Random } from '@woowacourse/mission-utils';

class RacingGame {
  constructor(cars, rounds) {
    this.cars = cars;
    this.rounds = rounds;
  }

  static isMovable() {
    return Random.pickNumberInRange(0, 9) >= 4;
  }

  *runGame() {
    for (let i = 0; i < this.rounds; i++) {
      this.runRound();
      yield this.cars;
    }
  }

  runRound() {
    this.cars.forEach((car) => {
      if (RacingGame.isMovable()) {
        car.move();
      }
    });
  }

  getWinners() {
    const max = Math.max(...this.cars.map((car) => car.moveCount));
    return this.cars.filter((car) => car.moveCount === max);
  }
}

export default RacingGame;
