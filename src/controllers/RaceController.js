import CarArray from "../models/CarArray";
import { validateCarNameArray, validateTryCount } from "../validators";
import { InputView, OutputView } from "../views";

class RaceController {
  async run() {
    try {
      OutputView.printInputCarArrayPrompt();
      const carNameArray = await this.getValidCarNameArray();

      OutputView.printInputTryCountPrompt();
      const tryCount = await this.getValidTryCount();

      const carArray = new CarArray(carNameArray);
      this.startRace(carArray, tryCount);
    } catch (error) {
      OutputView.printError(error.message);
      throw error;
    }
  }

  async getValidCarNameArray() {
    const inputCarNameArray = await InputView.readCarArray();
    validateCarNameArray(inputCarNameArray);
    return inputCarNameArray;
  }

  async getValidTryCount() {
    const inputTryCount = await InputView.readTryCount();
    validateTryCount(inputTryCount);
    return inputTryCount;
  }

  startRace(carArray, tryCount) {}
}

export default RaceController;
