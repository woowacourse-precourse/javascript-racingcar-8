import { Console } from '@woowacourse/mission-utils';

class CarRacingGame {
  carList;
  gameCount;

  constructor(carList, gameCount) {
    this.carList = carList;
    this.gameCount = gameCount;
  }

  playOneTurn() {
    this.carList.forEach((car) => {
      car.playOneGame(car.extractRandomNumber());
    });
  }

  printCurrentSteps() {
    this.carList.forEach((car) => {
      Console.print(`${car.carName} : ${'-'.repeat(car.steps)}`);
    });
  }
}

export default CarRacingGame;
