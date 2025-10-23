import { MESSAGES } from './constants/messages.js';
import Input from './IO/Input.js';
import Output from './IO/Output.js';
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
      const tryCountInput = await this.input.getInput(MESSAGES.TRY_INPUT);

      CarNameValidator.validateCarNames(carNameInput);
      TryCountValidator.validateTryCount(tryCountInput);
    } catch (error) {
      this.output.printMessage(error.message);
      throw error;
    }
  }
}

export default App;
