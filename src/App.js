import * as MissionUtils from '@woowacourse/mission-utils';

class App {
  async run() {
    const carNamesInput = await this.getCarNames();

    const tryCountInput = await this.getTryCount();
  }

  async getCarNames() {
    const input = await MissionUtils.Console.readLineAsync(
      "경주할 자동차 이름을 입력하세요.(이름은 쉼표(,) 기준으로 구분)"
    );
    return input;
  }

  async getTryCount() {
    const input = await MissionUtils.Console.readLineAsync(
      "시도할 회수는 몇회인가요?"
    );
    return input;
  }
}

export default App;
