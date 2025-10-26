import { MissionUtils } from "@woowacourse/mission-utils";
import { INTRO_MESSAGES } from "../constants/index.js";

const OutputView = {
  printEmptyLine() {
    MissionUtils.Console.print("\n");
  },

  printInputCarArrayPrompt() {
    MissionUtils.Console.print(INTRO_MESSAGES.INPUT_CAR_NAME_ARRAY);
  },

  printInputTryCountPrompt() {
    MissionUtils.Console.print(INTRO_MESSAGES.INPUT_TRY_COUNT);
  },

  printRaceResultTitle() {
    MissionUtils.Console.print(INTRO_MESSAGES.RACE_RESULT_TITLE);
  },

  printRaceResult(carArray) {
    carArray.getCarArray().forEach((car) => {
      const dashCount = "-".repeat(car.getDashCount());
      MissionUtils.Console.print(`${car.getName()} : ${dashCount}`);
    });
  },

  printWinners(winnerList) {
    MissionUtils.Console.print(INTRO_MESSAGES.FINAL_WINNER + winnerList);
  },

  printError(errorMessage) {
    MissionUtils.Console.print(errorMessage);
  },
};

export default OutputView;
