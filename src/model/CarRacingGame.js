import { Console } from '@woowacourse/mission-utils';

class CarRacingGame {
  #carList;
  #gameCount;

  constructor(carList, gameCount) {
    this.#carList = carList;
    this.#gameCount = gameCount;
  }

  playOneTurn() {
    this.#carList.forEach((car) => {
      car.playOneGame(car.extractRandomNumber());
    });
  }

  getWinners() {
    const maxSteps = Math.max(...this.#carList.map((car) => car.getSteps()));
    const winners = this.#carList
      .filter((car) => car.getSteps() === maxSteps)
      .map((car) => car.getCarName());

    return winners;
  }

  getCarList() {
    return this.#carList;
  }
  getGameCount() {
    return this.#gameCount;
  }
}

export default CarRacingGame;
