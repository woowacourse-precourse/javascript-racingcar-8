import { MissionUtils } from "@woowacourse/mission-utils";
import { RACING_VALIDATION } from "../utils/constant.js";

class Racing {
  constructor(players) {
    this._players = players;
  }

  get players() {
    return this._players;
  }

  isMove() {
    return (
      MissionUtils.Random.pickNumberInRange(
        RACING_VALIDATION.RANDOM_MIN,
        RACING_VALIDATION.RANDOM_MAX
      ) >= RACING_VALIDATION.THRESHOLD
    );
  }
}

export default Racing;
