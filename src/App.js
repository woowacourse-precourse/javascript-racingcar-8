import { MissionUtils } from '@woowacourse/mission-utils';

import checkCarName from './utils/checkCarName.js';
import checkParsedAttemptsInput from './utils/checkParsedAttemptsInput.js';

class App {
  async run() {
    const carNamesInput = await MissionUtils.Console.readLineAsync(
      '경주할 자동차 이름을 입력하세요.(이름은 쉼표(,) 기준으로 구분)\n'
    );
    const carNameArray = carNamesInput.split(',');

    checkCarName(carNameArray);

    const attemptsInput = await MissionUtils.Console.readLineAsync(
      '시도할 횟수는 몇 회인가요?\n'
    );
    const parsedAttemptsInput = Number(attemptsInput);

    checkParsedAttemptsInput(parsedAttemptsInput);
  }
}

export default App;
