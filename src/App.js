import { readInput } from "./io/InputHandler.js";
import { printError, printResult, printWinner } from "./io/OutputHandler.js";
import { parseRacingInput } from "./racing/Parser.js";
import { validationCarNames, validationTryCount } from "./racing/Validator.js";
import { Game } from "./racing/Game.js";
import { ERROR_MESSAGES, ERROR_PREFIX } from "./constants/error.js";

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
      let message = error?.message;
      if (message == null || !String(message).startsWith(ERROR_PREFIX)) {
        message = ERROR_MESSAGES.UNKNOWN;
      }
      printError(message);
      throw new Error(message);
    }
  }
}

export default App;
