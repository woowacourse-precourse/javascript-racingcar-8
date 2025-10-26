import { MissionUtils } from "@woowacourse/mission-utils";
import { GAME_RULES } from "../constants/index.js";

const getRandomNumberArray = (count) =>
  Array.from({ length: count }, () =>
    MissionUtils.Random.pickNumberInRange(
      GAME_RULES.RANDOM_NUMBER_MIN,
      GAME_RULES.RANDOM_NUMBER_MAX
    )
  );

export default getRandomNumberArray;
