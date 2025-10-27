import { MissionUtils } from "@woowacourse/mission-utils";
import MESSAGES from "../constants/messages.js";
import Validation from "../utill/Validation.js";
import Game from "../domain/Game.js";
import Rules from "../domain/Rules.js";
import Format from "../util/Format.js";

class RacingGame {
  async run() {
    try {
      MissionUtils.Console.print(MESSAGES.TEXT.ASK_NAMES);
      const namesInput = await MissionUtils.Console.readLineAsync();

      MissionUtils.Console.print(MESSAGES.TEXT.ASK_TRIES);
      const attemptsLine = await MissionUtils.Console.readLineAsync();

      const names = Validation.parseNames(namesInput);
      Validation.validateNames(names);

      const attempts = Validation.parseTryCount(attemptsLine);
      Validation.validateTryCount(attempts);

      const raceCars = Game.createCars(carNames);

      MissionUtils.Console.print(MESSAGES.TEXT.HEADER);

      Game.runRounds(
        raceCars,
        attempts,
        () => Rules.pickDigit(),
        (digit) => Rules.shouldAdvance(digit),
        (roundIndex, totalRounds, roundSnapshot) => {
          for (const car of roundSnapshot) {
            MissionUtils.Console.print(Format.progressLine(car.name, car.pos));
          }
          if (roundIndex < totalRounds - 1) {
            MissionUtils.Console.print("");
          }
        }
      );

      const winners = Game.determineWinners(raceCars);
      MissionUtils.Console.print(Format.winnersLine(winners));
    } catch (error) {}
  }
}

export default RacingGame;
