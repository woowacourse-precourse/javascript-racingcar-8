import { MissionUtils } from "@woowacourse/mission-utils";
import { INTRO_MESSAGES } from "../constants/index.js";

const OutputView = {
  printInputCarArrayPrompt() {
    MissionUtils.Console.print(INTRO_MESSAGES.INPUT_CAR_NAME_ARRAY);
  },

  printInputTryCountPrompt() {
    MissionUtils.Console.print(INTRO_MESSAGES.INPUT_TRY_COUNT);
  },

  printRaceResultTitle() {
    MissionUtils.Console.print(INTRO_MESSAGES.RACE_RESULT_TITLE);
  },

  printRaceResult() {
    MissionUtils.Console.print("");
  },

  printWinners() {
    MissionUtils.Console.print("");
  },

  printError() {
    MissionUtils.Console.print("");
  },
};

export default OutputView;
