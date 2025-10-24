import { Console } from '@woowacourse/mission-utils';

class RacingView {
  static async readCarNames() {
    const carNames = await Console.readLineAsync('경주할 자동차 이름을 입력하세요.(이름은 쉼표(,) 기준으로 구분)\n');
    return carNames;
  }

  async readTryCount() {}

  printRoundResult(cars) {}

  printWinners(winners) {}
}

export default RacingView;
