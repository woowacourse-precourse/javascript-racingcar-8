import InputParser from "./InputParser.js";
import InputView from "./InputView.js";
import RacingGame from "./RacingGame.js";
import OutputView from "./OutputView.js";
import InputValidator from "./InputValidator.js";

class App {
  async run() {
    const carNames = await this.#getCarNames();
    const rounds = await this.#getRounds();
    const game = new RacingGame(carNames, rounds);
    OutputView.printStartMessage();
    game.playGame(OutputView.printRoundResult);
    const winner = game.getWinners();
    OutputView.printWinners(winner);
  }
  async #getCarNames() {
    const input = await InputView.readCarNames();
    InputValidator.validateOriginalCarNamesInput(input);
    const parsed = InputParser.parseCarNames(input);
    return InputValidator.validateCarNameAfterParsed(parsed);
  }

  async #getRounds() {
    const input = await InputView.readRounds();
    const parsed = InputParser.parseRound(input);
    return InputValidator.validateRounds(parsed);
  }
}

export default App;
