import CarRacing from './CarRacing.js';
import { MESSAGES } from './constants/messages.js';
import Input from './IO/Input.js';
import Output from './IO/Output.js';
import { parseCarNames } from './utils/parser.js';

import CarNameValidator from './validators/CarNameValidator.js';
import TryCountValidator from './validators/TryCountValidator.js';

class App {
  constructor() {
    this.input = new Input();
    this.output = new Output();
  }

  async run() {
    try {
      const carNameInput = await this.input.getInput(MESSAGES.CAR_INPUT);
      CarNameValidator.validateCarNames(carNameInput);

      const tryCountInput = await this.input.getInput(MESSAGES.TRY_INPUT);
      TryCountValidator.validateTryCount(tryCountInput);

      const carNames = parseCarNames(carNameInput);

      this.output.printMessage(MESSAGES.RESULT);
      
      const carRacing = new CarRacing();
      carRacing.runRace(tryCountInput, carNames);
    } catch (error) {
      this.output.printMessage(error.message);
      throw error;
    }
  }
}

export default App;
