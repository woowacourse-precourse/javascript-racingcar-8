import { Random } from "@woowacourse/mission-utils";
import OutputView from "./OutputView.js";

class RacingGame {
  constructor(cars, rounds) {
    this.cars = cars;
    this.rounds = rounds;
  }

  start() {
    for (let i = 0; i < this.rounds; i++) {
      this.playRound();
    }
    const winners = this.getWinners();
    OutputView.printWinner(winners);
  }

  playRound() {
    this.cars.forEach((car) => this.tryMove(car));
    OutputView.printRoundResult(this.cars);
  }

  tryMove(car) {
    if (Random.pickNumberInRange(0, 9) >= 4) {
      car.move();
    }
  }

  getWinners() {
    const maxPosition = Math.max(...this.cars.map((car) => car.getPosition()));
    return this.cars
      .filter((car) => car.getPosition() === maxPosition)
      .map((car) => car.name);
  }
}

export default RacingGame;
