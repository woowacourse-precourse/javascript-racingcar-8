import { readInput } from "./io/InputHandler.js";
import { printError, printResult, printWinner } from "./io/OutputHandler.js";
import { parseRacingInput } from "./racing/Parser.js";
import { validationCarNames, validationTryCount } from "./racing/Validator.js";
import { Game } from "./racing/Game.js";

class App {
  async run() {
    try {
      const input = await readInput();
      const { names, tryCount } = parseRacingInput(input);
      const validNames = validationCarNames(names);
      const validTryCount = validationTryCount(tryCount);

      const game = new Game(validNames);
      const snapshots = game.play(validTryCount);

      printResult(snapshots);
      printWinner(game.winner());
    } catch (error) {
      printError(error);
    }
  }
}

export default App;
