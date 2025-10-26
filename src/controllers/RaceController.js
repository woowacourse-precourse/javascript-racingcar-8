import InputView from '../views/InputView.js';
import OutputView from '../views/OutputView.js';
import { PROMPT } from '../constants/prompts.js';
import ParsingService from '../services/ParsingService.js';
import CarFactory from '../services/CarFactory.js';
import InputValidator from '../services/InputValidator.js';

class RaceController {
  constructor(raceEngine) {
    this.raceEngine = raceEngine;
  }

  async start() {
    try {
      const cars = await this.getCarsFromUserInput();
      const attempts = await this.getAttemptCountFromUserInput();
      this.race(cars, attempts);
      this.announceWinners(cars);
    } catch (error) {
      OutputView.printError(error.message);
      throw error;
    }
  }

  async getCarsFromUserInput() {
    const input = await InputView.readLine(PROMPT.CAR_NAMES + '\n');
    const carNames = ParsingService.parseCarNames(input);
    InputValidator.validateCarNames(carNames);
    return CarFactory.toCars(carNames);
  }

  async getAttemptCountFromUserInput() {
    const input = await InputView.readLine(PROMPT.ATTEMPTS + '\n');
    const parsed = ParsingService.parseAttemptCount(input);
    InputValidator.validateAttemptCount(parsed);
    return Number(parsed);
  }

  race(cars, attempts) {
    OutputView.printExecutionHeader();
    for (let i = 0; i < attempts; i++) {
      const roundSnapShot = this.raceEngine.playRound(cars);
      OutputView.printRoundResult(roundSnapShot);
      OutputView.print('');
    }
  }

  announceWinners(cars) {
    const winners = this.raceEngine.findWinners(cars);
    OutputView.printWinners(winners);
  }
}

export default RaceController;
