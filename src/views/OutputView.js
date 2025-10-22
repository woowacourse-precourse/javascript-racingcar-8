import { Console } from '@woowacourse/mission-utils';
import PROMPT_MESSAGES from '../constants/promptMessages.js';

class OutputView {
  printResultHeader() {
    Console.print(PROMPT_MESSAGES.RESULT_HEADER);
  }

  printStepResult(result) {
    result.forEach((car) => {
      const [name, distance] = car;
      Console.print(`${name} : ${'-'.repeat(distance)}`);
    });
    Console.print('');
  }

  printWinners(winners) {
    Console.print(`${PROMPT_MESSAGES.FINAL_WINNERS_PREFIX} : ${winners.join(', ')}`);
  }
}

export default OutputView;
