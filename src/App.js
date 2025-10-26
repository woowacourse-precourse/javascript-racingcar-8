import { MissionUtils } from '@woowacourse/mission-utils';
import Car from './Car.js';

class App {
  validateCarNames(input) {
    if (input.length === 0 || /^,|,$|,,/.test(input)) {
      throw new Error('[ERROR] 빈 값이거나 형식에 맞지 않습니다.');
    }

    const names = input.split(',').map(name => name.trim());

    if (names.some(name => name.length > 5)) {
      throw new Error('[ERROR] 자동차 이름은 5자 이하만 가능합니다.');
    }

    if (new Set(names).size !== names.length) {
      throw new Error('[ERROR] 자동차 이름은 중복될 수 없습니다.');
    }

    return names;
  }

  validateAttempts(input) {
    if (!/^\d+$/.test(input.trim())) {
      throw new Error('[ERROR] 시도 횟수는 숫자여야 합니다.');
    }

    const attempts = Number(input.trim());

    if (attempts <= 0) {
      throw new Error('[ERROR] 시도 횟수는 1 이상의 숫자여야 합니다.');
    }

    return attempts;
  }

  createCars(carNames) {
    return carNames.map(name => new Car(name));
  }

  playRound(cars) {
    cars.forEach(car => car.attemptMove());
  }

  printRoundResult(cars) {
    cars.forEach(car => {
      const position = '-'.repeat(car.getPosition());
      MissionUtils.Console.print(`${car.getName()} : ${position}`);
    });
    MissionUtils.Console.print('');
  }

  findMaxPosition(cars) {
    return Math.max(...cars.map(car => car.getPosition()));
  }

  findWinners(cars) {
    const maxPosition = this.findMaxPosition(cars);
    return cars.filter(car => car.getPosition() === maxPosition);
  }

  printWinners(cars) {
    const winners = this.findWinners(cars);
    const winnerNames = winners.map(car => car.getName()).join(', ');
    MissionUtils.Console.print(`최종 우승자 : ${winnerNames}`);
  }

  async getCarNamesFromUser() {
    const input = await MissionUtils.Console.readLineAsync(
      '경주할 자동차 이름을 입력하세요.(이름은 쉼표(,) 기준으로 구분)\n'
    );
    return this.validateCarNames(input);
  }

  async getAttemptsFromUser() {
    const input = await MissionUtils.Console.readLineAsync(
      '시도할 횟수는 몇 회인가요?\n'
    );
    return this.validateAttempts(input);
  }

  playRace(cars, attempts) {
    MissionUtils.Console.print('\n실행 결과');
    for (let i = 0; i < attempts; i++) {
      this.playRound(cars);
      this.printRoundResult(cars);
    }
  }

  async run() {
    const carNames = await this.getCarNamesFromUser();
    const attempts = await this.getAttemptsFromUser();
    const cars = this.createCars(carNames);

    this.playRace(cars, attempts);
    this.printWinners(cars);
  }
}

export default App;

