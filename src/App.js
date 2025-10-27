import { Console, Random } from '@woowacourse/mission-utils';

class App {
  static MAX_CAR_NAME_LENGTH = 5;
  static MIN_CAR_COUNT = 2;
  static CAN_MOVE_VALUE = 4;
  static MAX_TRY_COUNT = 200;

  cars = {};

  async run() {
    const carNamesInput = await Console.readLineAsync(App.MESSAGE.INPUT);

    const tryCountInput = await Console.readLineAsync(App.MESSAGE.OUTPUT);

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
      const canMove = random >= App.CAN_MOVE_VALUE;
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
    if (carNames.length < App.MIN_CAR_COUNT)
      throw new Error(App.ERROR_MESSAGE.CAR_COUNT);
  }

  validateCarNameLengths(carNames) {
    if (carNames.some((name) => name.length > App.MAX_CAR_NAME_LENGTH))
      throw new Error(App.ERROR_MESSAGE.CAR_NAME_LENGTH);
  }

  validateTryCount(tryCount) {
    if (Number(tryCount) > App.MAX_TRY_COUNT) {
      throw new Error(App.ERROR_MESSAGE.TRY_COUNT_MAX);
    }
  }

  validateTryCountIsNumber(tryCount) {
    const num = Number(tryCount);
    if (isNaN(num) || num <= 0)
      throw new Error(App.ERROR_MESSAGE.TRY_COUNT_NUMBER);
  }

  static ERROR_MESSAGE = {
    CAR_COUNT: '[ERROR] 자동차가 1대 이하라면 경주가 불가능합니다.',
    CAR_NAME_LENGTH: '[ERROR] 자동차의 이름은 5글자를 초과할 수 없습니다.',
    TRY_COUNT_MAX:
      '[ERROR] 자동차 연료가 부족합니다! 200회 이하로만 시도해주세요.',
    TRY_COUNT_NUMBER: '[ERROR] 시도 횟수는 1 이상의 숫자로 입력해주세요.',
  };

  static MESSAGE = {
    INPUT: '경주할 자동차 이름을 입력하세요.(이름은 쉼표(,) 기준으로 구분) \n',
    OUTPUT: '시도할 횟수는 몇 회인가요? \n',
  };
}

export default App;
