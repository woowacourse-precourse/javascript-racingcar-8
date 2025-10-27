import InputView from "./InputView.js";
import OutputView from "./OutputView.js";
import Validator from "./Validator.js";
import RacingGame from "./RacingGame.js";

class App {
  async run() {
    try {
      const { game, gameRounds } = await this.setupGame();
      const totalResults = [];

      for (let i = 0; i < gameRounds; i += 1) {
        game.runRound();
        const roundResult = game.getRoundResult();
        totalResults.push(roundResult); 
      }

      OutputView.printGameResult(totalResults.join("\n\n"));

      const winners = game.getWinners();
      OutputView.printWinner(winners);
    } catch (error) {
      OutputView.printError(error.message);
      throw error;
    }
  }

  async setupGame() {
    const carNamesInput = await InputView.readCarNames();
    const gameRoundsInput = await InputView.readGameRounds();

    const cleanedCarNamesInput = carNamesInput
      .split(",")
      .map((name) => name.trim())
      .join(",");

    Validator.validateCarNames(cleanedCarNamesInput);
    const gameRounds = Validator.validateRounds(gameRoundsInput);
    const carNames = cleanedCarNamesInput
      .split(",")
      .filter((name) => name.length > 0);

    const game = new RacingGame(carNames);
    return { game, gameRounds };
  }
}

export default App;
