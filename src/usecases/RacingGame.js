import Game from "../domain/Game.js";
import Rules from "../domain/Rules.js";
import RacePrompter from "./RacePrompter.js";
import RacePrinter from "./RacePrinter.js";

class RacingGame {
  async run() {
    try {
      const { carNames, attempts } = await RacePrompter.promptInputs();
      const raceCars = Game.createCars(carNames);

      RacePrinter.printHeader();

      Game.runRounds(
        raceCars,
        attempts,
        () => Rules.pickDigit(),
        (digit) => Rules.shouldAdvance(digit),
        (roundIndex, totalRounds, roundSnapshot) => {
          RacePrinter.printRoundSnapshot(
            roundIndex,
            totalRounds,
            roundSnapshot
          );
        }
      );
      RacePrinter.printWinners(raceCars);
    } catch (error) {
      RacePrinter.printError(error);
      throw error;
    }
  }
}

export default RacingGame;
