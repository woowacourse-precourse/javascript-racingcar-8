import { readCarNames, readAttemptCount } from './views/Input.js';
import { printResultTitle, printRoundResult, printWinners } from './views/Output.js';
import { createCars, playOneRound } from './controllers/RacingGame.js';
import { Winner } from './utils/index.js';

class App {
  async run() {
    const carNames = await readCarNames();
    const attemptCount = await readAttemptCount();

    const cars = createCars(carNames);

    printResultTitle();
    for (let i = 0; i < attemptCount; i += 1) {
      playOneRound(cars);
      printRoundResult(cars);
    }

    const winners = Winner.findWinners(cars);
    printWinners(winners);
  }
}

export default App;
