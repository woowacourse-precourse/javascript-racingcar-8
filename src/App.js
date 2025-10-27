import InputView from './InputView.js';
import RacingGame from './RacingGame.js';
import Validator from './Validator.js';
import OutputView from './OutputView.js';

class App {
  async run() {
    try {
      this.carNames = await InputView.carNames();
      Validator.carName(this.carNames);

      this.tryCount = await InputView.tryCount();
      Validator.tryCount(this.tryCount);

      const game = new RacingGame(this.carNames);

      OutputView.printStartMessage();

      const results = game.play(this.tryCount);

      results.forEach((round) => {
        OutputView.printRoundResult(round);
      });

      const winners = game.getWinners();
      OutputView.printWinners(winners);
    } catch (error) {
      OutputView.printError(error.message);
      throw error;
    }
  }
}

export default App;
