import { ERROR_MESSAGES } from '../constants/error.js';
import Car from '../model/Car.js';
import RacingGame from '../model/RacingGame.js';
import { isEmpty } from '../utils/validator.js';
import RacingView from '../view/RacingView.js';

class RacingController {
  async run() {
    const carNames = (await RacingView.readCarNames()).split(',');

    if (carNames.some((name) => isEmpty(name))) {
      throw Error(ERROR_MESSAGES.INPUT_EMPTY_CARNAME);
    }

    const cars = carNames.map((name) => new Car(name.trim()));

    const tryCount = Number(await RacingView.readTryCount());

    if (!Number.isInteger(tryCount) || tryCount <= 0) {
      throw Error(ERROR_MESSAGES.INVALID_NUMBER);
    }

    const game = new RacingGame(cars, tryCount);

    RacingView.printRunStartMessage();

    for (const cars of game.runGame()) {
      RacingView.printRoundResult(cars);
    }

    const winners = game.getWinners();
    RacingView.printWinners(winners.map((winner) => winner.name));
  }
}

export default RacingController;
