import { Random } from '@woowacourse/mission-utils';
import InputView from '../view/InputView.js';
import OutputView from '../view/OutputView.js';
import InputValidator from '../validator/InputValidator.js';
import RacingGame from '../domain/RacingGame.js';

class GameController {
  async run() {
    const carNames = await this.#getCarNames();
    const rounds = await this.#getRounds();
    
    this.#playGame(carNames, rounds);
  }

  async #getCarNames() {
    const carNames = await InputView.readCarNames();
    InputValidator.validateCarNames(carNames);
    return carNames;
  }

  async #getRounds() {
    const rounds = await InputView.readRounds();
    InputValidator.validateRounds(rounds);
    return rounds;
  }

  #playGame(carNames, rounds) {
    const game = new RacingGame(carNames, rounds);
    
    game.play(() => this.#generateRandomValues(carNames.length));
    
    this.#printResults(game);
  }

  #generateRandomValues(count) {
    return Array.from({ length: count }, () => 
      Random.pickNumberInRange(0, 9)
    );
  }

  #printResults(game) {
    OutputView.printStartMessage();
    
    const results = game.getResults();
    results.forEach(roundResult => {
      OutputView.printRoundResult(roundResult);
    });
    
    const winners = game.getWinners();
    OutputView.printWinners(winners);
  }
}

export default GameController;