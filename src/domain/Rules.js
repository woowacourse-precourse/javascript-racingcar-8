import { MissionUtils } from "@woowacourse/mission-utils";

class Rules {
  static pickDigit() {
    return MissionUtils.Random.pickNumberInRange(0, 9);
  }

  static shouldAdvance(digit) {
    return digit >= 4;
  }
}

export default Rules;
