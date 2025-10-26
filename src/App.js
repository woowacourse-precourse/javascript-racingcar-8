import { readInput } from "./io/InputHandler.js";
import { printError, printResult, printWinner } from "./io/OutputHandler.js";
import { parseRacingInput } from "./racing/Parser.js";
import { validationCarNames, validationTryCount } from "./racing/Validator.js";
import { Game } from "./racing/Game.js";

class App {
  async run() {
    try {
      const input = await readInput();
      const { namesLine, countLine } = parseRacingInput(input);
      const names = validationCarNames(namesLine);
      const tryCount = validationTryCount(countLine);

      const game = new Game(names);
      const snapshots = game.play(tryCount);

      printResult(snapshots);
      printWinner(game.winner());
    } catch (error) {
      printError(error);
    }
  }
}

export default App;
