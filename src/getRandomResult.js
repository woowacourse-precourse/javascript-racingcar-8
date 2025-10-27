import { MissionUtils } from "@woowacourse/mission-utils";

export function getRandomResult() {
  if (MissionUtils.Random.pickNumberInRange(0, 9) >= 4) {
    return 1;
  } else return 0;
}
