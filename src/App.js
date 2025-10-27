import { Console, Random } from '@woowacourse/mission-utils';

class App {
  cars = {};

  async run() {
    const carNamesInput = await Console.readLineAsync(
      '경주할 자동차 이름을 입력하세요.(이름은 쉼표(,) 기준으로 구분) \n'
    );

    const tryCountInput =
      await Console.readLineAsync('시도할 횟수는 몇 회인가요? \n');

    const carNames = this.splitCars(carNamesInput);

    this.validateCarCount(carNames);
    this.validateCarNameLengths(carNames);
    this.validateTryCount(tryCountInput);
    this.validateTryCountIsNumber(tryCountInput);

    this.initCars(carNames);
    this.gameStart(carNames, Number(tryCountInput));

    const winners = this.calculateWinner();
    this.printWinner(winners);
  }

  gameStart(carNames, tryCount) {
    for (let i = 0; i < Number(tryCount); i++) {
      const randomNumbers = this.generateRandomNumbersForCars(carNames);
      const calculatedCars = this.calculateMoveFlags(randomNumbers);
      this.moveCars(calculatedCars);
      this.printCars();
      Console.print('');
    }
  }

  splitCars(carNamesInput) {
    return carNamesInput
      .split(',')
      .map((name) => name.trim())
      .filter((name) => name !== '');
  }

  initCars(carNames) {
    carNames.forEach((name) => (this.cars[name] = ''));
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
    calculatedCars.forEach(({ name, canMove }) => {
      if (canMove) this.cars[name] += '-';
    });
  }

  printCars() {
    Object.entries(this.cars).forEach(([name, position]) => {
      Console.print(`${name} : ${position}`);
    });
  }

  calculateWinner() {
    const maxDistance = Math.max(
      ...Object.values(this.cars).map((position) => position.length)
    );
    const winners = Object.entries(this.cars).filter(
      ([_, position]) => position.length === maxDistance
    );

    return winners.map(([name]) => name);
  }

  printWinner(winners) {
    Console.print(`최종 우승자 : ${winners.join(', ')}`);
  }

  validateCarCount(carNames) {
    if (carNames.length < 2)
      throw new Error('[ERROR] 자동차가 1대 이하라면 경주가 불가능합니다.');
  }

  validateCarNameLengths(carNames) {
    if (carNames.some((name) => name.length > 5))
      throw new Error('[ERROR] 자동차의 이름은 5글자를 초과할 수 없습니다.');
  }

  validateTryCount(tryCount) {
    if (Number(tryCount) > 200) {
      throw new Error(
        '[ERROR] 자동차 연료가 부족합니다! 200회 이하로만 시도해주세요.'
      );
    }
  }

  validateTryCountIsNumber(tryCount) {
    const num = Number(tryCount);
    if (isNaN(num) || num <= 0)
      throw new Error('[ERROR] 시도 횟수는 1 이상의 숫자로 입력해주세요.');
  }
}

export default App;
