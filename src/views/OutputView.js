import { MissionUtils } from '@woowacourse/mission-utils';
import { SYMBOL, TITLE } from '../constants/index.js';

class OutputView {
  static printExecutionHeader() {
    MissionUtils.Console.print(TITLE.RESULT);
  }

  static printRoundResult(roundSnapShot) {
    roundSnapShot.forEach((car) => {
      const message = `${car.name}${SYMBOL.NAME_COLON}${SYMBOL.DISTANCE.repeat(
        car.position
      )}`;

      MissionUtils.Console.print(message);
    });
  }

  static printWinners(names) {
    const message = `${TITLE.WINNER_PREFIX}${names.join(SYMBOL.WINNER_SEP)}`;

    MissionUtils.Console.print(message);
  }

  static printError(message) {
    MissionUtils.Console.print(`${message}`);
  }

  static print(message) {
    MissionUtils.Console.print(message);
  }
}

export default OutputView;
