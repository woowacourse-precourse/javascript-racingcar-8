import Input from '../IO/Input.js';
import { MESSAGES } from '../constants/messages.js';
import parseCarNames from '../utils/parser.js';
import CarNameValidator from '../validators/CarNameValidator.js';
import TryCountValidator from '../validators/TryCountValidator.js';

class InputView {
  constructor() {
    this.input = new Input();
  }

  async getCarNames() {
    const carNameInput = await this.input.getInput(MESSAGES.CAR_INPUT);
    CarNameValidator.validateInput(carNameInput);

    const carNames = parseCarNames(carNameInput);
    CarNameValidator.validateCarNames(carNames);

    return carNames;
  }

  async getTryCount() {
    const tryCountInput = await this.input.getInput(MESSAGES.TRY_INPUT);
    TryCountValidator.validateTryCount(tryCountInput);
    return Number(tryCountInput);
  }
}

export default InputView;
