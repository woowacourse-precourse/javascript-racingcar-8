import { Console } from '@woowacourse/mission-utils';

class CarRacingGame {
  carList;
  gameCount;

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
      Console.print(`${car.carName} : ${'-'.repeat(car.steps)}`);
    });
  }

  printWinner() {
    const maxSteps = Math.max(...this.carList.map((car) => car.steps));
    const winners = this.carList
      .filter((car) => car.steps === maxSteps)
      .map((car) => car.carName);

    Console.print(`최종 우승자 : ${winners.join(', ')}`);
  }
}

export default CarRacingGame;
