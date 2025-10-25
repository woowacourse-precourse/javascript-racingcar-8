import { MissionUtils } from '@woowacourse/mission-utils';
import { SYMBOL, TITLE } from '../constants';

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
}

export default OutputView;
