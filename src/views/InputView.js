import { MissionUtils } from '@woowacourse/mission-utils';

class InputView {
  static async readLine(query) {
    return MissionUtils.Console.readLineAsync(query);
  }
}

export default InputView;
