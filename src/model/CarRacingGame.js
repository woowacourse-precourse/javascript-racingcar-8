import { Console } from '@woowacourse/mission-utils';

class CarRacingGame {
  #carList;
  #gameCount;

  constructor(carList, gameCount) {
    this.carList = carList;
    this.gameCount = gameCount;
  }

  playGame() {
    Console.print('\n실행 결과');
    for (let i = 0; i < this.gameCount; i++) {
      this.playOneTurn();
      this.printCurrentSteps();
      Console.print('');
    }
    this.printWinner();
  }

  playOneTurn() {
    this.carList.forEach((car) => {
      car.playOneGame(car.extractRandomNumber());
    });
  }

  printCurrentSteps() {
    this.carList.forEach((car) => {
      Console.print(`${car.getCarName()} : ${'-'.repeat(car.getSteps())}`);
    });
  }

  printWinner() {
    const maxSteps = Math.max(...this.carList.map((car) => car.getSteps()));
    const winners = this.carList
      .filter((car) => car.getSteps() === maxSteps)
      .map((car) => car.getCarName());

    Console.print(`최종 우승자 : ${winners.join(', ')}`);
  }

  getCarList() {
    return this.carList;
  }
  getGameCount() {
    return this.gameCount;
  }
}

export default CarRacingGame;
