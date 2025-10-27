import Car from '../model/Car.js';
import RacingGame from '../model/RacingGame.js';
import { parseCarNames, parseTryCount } from '../utils/parser.js';
import { validateCarNames, validateTryCount } from '../utils/validator.js';
import RacingView from '../view/RacingView.js';

class RacingController {
  async run() {
    const carNames = await this.getValidCarNames();
    const tryCount = await this.getValidTryCount();

    const cars = this.initCars(carNames);
    const game = this.initGame(cars, tryCount);

    RacingView.printRunStartMessage();

    for (const cars of game.runGame()) {
      RacingView.printRoundResult(cars);
    }

    const winners = game.getWinners();
    RacingView.printWinners(winners.map((winner) => winner.name));
  }

  async getValidCarNames() {
    const carNames = await RacingView.readCarNames();
    const parsedCarNames = parseCarNames(carNames);
    return validateCarNames(parsedCarNames);
  }

  async getValidTryCount() {
    const tryCount = await RacingView.readTryCount();
    const parsedTryCount = parseTryCount(tryCount);
    return validateTryCount(parsedTryCount);
  }

  initCars(carNames) {
    return carNames.map((name) => new Car(name));
  }

  initGame(cars, tryCount) {
    return new RacingGame(cars, tryCount);
  }
}

export default RacingController;
