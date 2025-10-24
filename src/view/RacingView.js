import { Console } from '@woowacourse/mission-utils';

class RacingView {
  static async readCarNames() {
    const carNames = await Console.readLineAsync('경주할 자동차 이름을 입력하세요.(이름은 쉼표(,) 기준으로 구분)\n');
    return carNames;
  }

  static async readTryCount() {
    const tryCount = await Console.readLineAsync('시도할 횟수는 몇 회인가요?\n');
    return tryCount;
  }

  static printRunStartMessage() {
    Console.print('\n실행 결과');
  }

  static printRoundResult(cars) {
    cars.forEach((car) => {
      Console.print(`${car.name} : ${'-'.repeat(car.moveCount)}`);
    });
    Console.print('');
  }

  static printWinners(winners) {
    Console.print(`최종 우승자 : ${winners.join(', ')}`);
  }
}

export default RacingView;
