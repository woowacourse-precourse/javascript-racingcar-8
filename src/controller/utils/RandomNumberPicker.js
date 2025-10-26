import { MissionUtils } from "@woowacourse/mission-utils";

class RandomNumberPicker {
  execute() {
    return MissionUtils.Random.pickNumberInRange(0, 9);
  }
}

export default RandomNumberPicker;
