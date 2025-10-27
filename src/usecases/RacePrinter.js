import { MissionUtils } from "@woowacourse/mission-utils";
import MESSAGES from "../constants/messages.js";
import Format from "../util/Format.js";
import Game from "../domain/Game.js";

class RacePrinter {
  static printHeader() {
    MissionUtils.Console.print(MESSAGES.TEXT.HEADER);
  }

  static printRoundSnapshot(roundIndex, totalRounds, roundSnapshot) {
    for (const car of roundSnapshot) {
      MissionUtils.Console.print(Format.progressLine(car.name, car.pos));
    }
    if (roundIndex < totalRounds - 1) {
      MissionUtils.Console.print("");
    }
  }

  static printWinners(raceCars) {
    const winners = Game.determineWinners(raceCars);
    MissionUtils.Console.print(Format.winnersLine(winners));
  }

  static printError(error) {
    let message = "[ERROR] 알 수 없는 오류가 발생했습니다.";
    if (error && error.message) {
      message = error.message;
    }
    MissionUtils.Console.print(message);
  }
}

export default RacePrinter;
