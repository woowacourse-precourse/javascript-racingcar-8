import { Console, Random } from '@woowacourse/mission-utils';

class App {
  static cars = {};

  async run() {
    const carNamesInput = await Console.readLineAsync(
      '경주할 자동차 이름을 입력하세요.(이름은 쉼표(,) 기준으로 구분) \n'
    );
    const tryCountInput =
      await Console.readLineAsync('시도할 횟수는 몇 회인가요? \n');

    const carNames = this.splitCars(carNamesInput);
    this.initCars(carNames);
    this.moveCars(
      this.calculateMoveFlags(this.generateRandomNumbersForCars(carNames))
    );
    this.printCars();
  }

  splitCars(carNamesInput) {
    return carNamesInput.split(',');
  }

  initCars(carNames) {
    carNames.forEach((name) => (App.cars[name] = ''));
  }

  generateRandomNumbersForCars(carNames) {
    return carNames.map((name) => {
      const random = Random.pickNumberInRange(0, 9);
      return { name, random };
    });
  }

  calculateMoveFlags(randomNumbers) {
    return randomNumbers.map(({ name, random }) => {
      const canMove = random >= 4;
      return { name, canMove };
    });
  }

  moveCars(calculatedCars) {
    calculatedCars.map(({ name, canMove }) => {
      if (canMove) App.cars[name] += '-';
    });
  }

  printCars() {
    Object.entries(App.cars).forEach(([name, position]) => {
      Console.print(`${name} : ${position}`);
    });
  }
}

export default App;
