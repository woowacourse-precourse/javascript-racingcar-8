import { Random } from '@woowacourse/mission-utils';
import { GAME_CONFIG } from '../constants/gameConstants.js';
import RacingGame from '../model/racingGame.js';
import InputValidator from '../validator/inputValidator.js';
import InputView from '../view/inputView.js';
import OutputView from '../view/outputView.js';

class RacingController {
  async run() {
    const carNames = await this.#getCarNames();
    const attemptCount = await this.#getAttemptCount();

    let game = new RacingGame(carNames);

    OutputView.printNewLine();
    OutputView.printResultHeader();

    for (let i = 0; i < attemptCount; i++) {
      game = game.playRound(this.#generateRandomValue);
      OutputView.printRoundResult(game.getCars());
      OutputView.printNewLine();
    }

    const winners = game.getWinners();
    OutputView.printWinners(winners);
  }

  async #getCarNames() {
    const input = await InputView.readCarNames();
    return InputValidator.validateCarNames(input);
  }

  async #getAttemptCount() {
    const input = await InputView.readAttemptCount();
    return InputValidator.validateAttemptCount(input);
  }

  #generateRandomValue() {
    return Random.pickNumberInRange(
        GAME_CONFIG.MIN_RANDOM_VALUE, GAME_CONFIG.MAX_RANDOM_VALUE);
  }
}

export default RacingController;
