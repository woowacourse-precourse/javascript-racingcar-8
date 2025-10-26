import { MissionUtils } from '@woowacourse/mission-utils';

import Car from './models/Car.js';
import playGame from './playGame.js';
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

    const cars = [];
    for (const carName of carNameArray) {
      cars.push(new Car(carName));
    }

    playGame(cars, parsedAttemptsInput);
  }
}

export default App;
