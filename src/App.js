import { MissionUtils } from '@woowacourse/mission-utils';
import Car from './models/Car.js';
import InputParser from './utils/InputParser.js';
import Validator from './utils/Validator.js';
import MoveDecider from './utils/MoveDecider.js';
import RacingGame from './service/RacingGame.js';
import WinnerDecider from './utils/WinnerDecider.js';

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

      MissionUtils.Console.print('\n실행 결과');
      const game = new RacingGame(cars, new MoveDecider());

      game.play(attemptCount, {
        renderRound: (cars) => {
          cars.forEach((car) => {
            MissionUtils.Console.print(
              `${car.getName()} : ${'-'.repeat(car.getPosition())}`,
            );
          });
          MissionUtils.Console.print('');
        },
      });

      const winners = WinnerDecider.getWinners(cars);
      MissionUtils.Console.print(`최종 우승자 : ${winners.join(', ')}`);
    } catch (error) {
      MissionUtils.Console.print(error.message);
    }
  }
}

export default App;
