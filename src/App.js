import { MissionUtils } from '@woowacourse/mission-utils';
import Car from './models/Car.js';
import InputParser from './utils/InputParser.js';
import Validator from './utils/Validator.js';

class App {
  async run() {
    try {
      const carNameInput = await MissionUtils.Console.readLineAsync(
        '경주할 자동차 이름을 입력하세요.(이름은 쉼표(,) 기준으로 구분)\n',
      );
      const carNames = InputParser.parseCarNames(carNameInput);
      Validator.validateCarNames(carNames);

      const attemptCountInput =
        await MissionUtils.Console.readLineAsync(
          '시도할 횟수는 몇 회인가요?\n',
        );
      const attemptCount = InputParser.parseAttemptCount(attemptCountInput);
      Validator.validateAttemptCount(attemptCount);

      const cars = carNames.map((name) => new Car(name));
    } catch (error) {
      MissionUtils.Console.print(error.message);
    }
  }
}

export default App;
