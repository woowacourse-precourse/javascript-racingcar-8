import RaceSimulator from '../models/RaceSimulator.js';
import InputView from '../views/InputView.js';
import OutputView from '../views/OutputView.js';
import { validateNameListFormat, validateNumericValue } from '../utils/validators.js';
import PROMPT_MESSAGES from '../constants/promptMessages.js';

class RaceController {
  #inputView;
  #outputView;

  constructor() {
    this.#inputView = new InputView();
    this.#outputView = new OutputView();
  }

  async start() {
    const carNames = await this.#readCarNames();
    validateNameListFormat(carNames);
    const attemptCount = await this.#readAttemptCount();
    validateNumericValue(attemptCount);
    this.#runRace(carNames, Number(attemptCount));
  }

  async #readCarNames() {
    return await this.#inputView.readString(PROMPT_MESSAGES.CAR_NAMES_INPUT);
  }

  async #readAttemptCount() {
    return await this.#inputView.readString(PROMPT_MESSAGES.ATTEMPT_COUNT_INPUT);
  }

  #runRace(carNames, attemptCount) {
    const simulator = new RaceSimulator(carNames, attemptCount);
    this.#outputView.printResultHeader();
    while (simulator.hasRemainingAttempts()) {
      const positions = simulator.executeStep();
      this.#outputView.printStepResult(positions);
    }
    this.#outputView.printWinners(simulator.getRaceWinners());
  }
}

export default RaceController;
