import { Console, Random } from "@woowacourse/mission-utils";
import Car from "./Car.js";

class RacingGame {
  #cars;
  #totalRounds;

  constructor(carNames, rounds) {
    this.#cars = carNames.map((name) => new Car(name));
    this.#totalRounds = rounds;
  }

  playGame() {
    for (let _ = 0; _ < this.#totalRounds; _++) {
      this.#playOneRound();
      this.#cars.forEach((car) => {
        Console.print(car.getStatus());
      });
    }
  }

  #playOneRound() {
    for (const car of this.#cars) {
      const randomValue = Random.pickNumberInRange(0, 9);
      car.attemptMove(randomValue);
    }
  }

  getWinners() {
    const maxPosition = Math.max(...this.#cars.map((car) => car.getDashCount()));
    return this.#cars.filter((car) => car.getDashCount() === maxPosition).map((car) => car.getCarName());
  }
}

export default RacingGame;
