import { Console } from '@woowacourse/mission-utils';
import { INPUT_MESSAGES } from '../constants/gameConstants.js';

class InputView {
  static async readCarNames() {
    return await Console.readLineAsync(INPUT_MESSAGES.CAR_NAMES);
  }

  static async readAttemptCount() {
    return await Console.readLineAsync(INPUT_MESSAGES.ATTEMPT_COUNT);
  }
}

export default InputView;
