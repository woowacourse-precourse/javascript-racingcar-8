import { Console } from '@woowacourse/mission-utils';
import { OUTPUT_MESSAGES } from '../constants/gameConstants.js';

class OutputView {
  static printResultHeader() {
    Console.print(OUTPUT_MESSAGES.RESULT_HEADER);
  }

  static printRoundResult(cars) {
    cars.forEach(car => {
      const position = '-'.repeat(car.getPosition());
      Console.print(`${car.getName()} : ${position}`);
    });
  }

  static printWinners(winners) {
    const winnerNames = winners.join(', ');
    Console.print(`${OUTPUT_MESSAGES.WINNERS}${winnerNames}`);
  }

  static printError(message) {
    Console.print(message);
  }

  static printNewLine() {
    Console.print('');
  }
}

export default OutputView;
