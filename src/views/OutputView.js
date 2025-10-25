import { MissionUtils } from '@woowacourse/mission-utils';
import { TITLE } from '../constants';

class OutputView {
  static printExecutionHeader() {
    MissionUtils.Console.print(TITLE.RESULT);
  }
}

export default OutputView;
