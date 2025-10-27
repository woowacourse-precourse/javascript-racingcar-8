import { Console } from "@woowacourse/mission-utils";
import Car from "./Car.js";
import { OutputManager } from "./OutputManager.js";
import { Validator } from "./Validator.js";

export class RaceManager {
  #racingCars = [];
  #rounds = 0;

  constructor(carNames, rounds) {
    Validator.validateCarNames(carNames);
    Validator.validateNumberOfRounds(rounds);
    for (let name of carNames) {
      this.#racingCars.push(new Car(name));
    }
    this.#rounds = rounds;
  }

  startRace() {
    OutputManager.print(`\n실행 결과`);
    while (this.#rounds) {
      this.#playRound();
      this.#rounds--;
      OutputManager.print(``);
    }
  }

  #playRound() {
    for (let car of this.#racingCars) {
      car.move();
      car.printResult();
    }
  }

  getWinner() {
    if (this.#rounds) {
      throw new Error(`[ERROR] 아직 경주가 끝나지 않았습니다.`);
    }
    const furthestDistance = Math.max(
      ...this.#racingCars.map((e) => e.getCurrentDistance())
    );

    return this.#racingCars
      .filter((car) => car.getCurrentDistance() === furthestDistance)
      .map((car) => car.getName());
  }
}
