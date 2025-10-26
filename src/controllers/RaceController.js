import CarArray from "../models/CarArray.js";
import getRandomNumberArray from "../utils/getRandomNumberArray.js";
import { validateCarNameArray, validateTryCount } from "../validators/index.js";
import { InputView, OutputView } from "../views/index.js";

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
    return Number(inputTryCount);
  }

  startRace(carArray, tryCount) {
    OutputView.printRaceResultTitle();
    this.executeRace(carArray, tryCount);
    OutputView.printWinners(this.getWinnerList(carArray));
  }

  playRound(carArray) {
    const randomNumberArray = getRandomNumberArray(
      carArray.getCarArray().length
    );
    carArray.moveCarArray(randomNumberArray);
  }

  executeRace(carArray, tryCount) {
    for (let i = 0; i < tryCount; i++) {
      this.playRound(carArray);
      OutputView.printRaceResult(carArray);
      OutputView.printEmptyLine();
    }
  }

  getWinnerList(carArray) {
    const winnerArray = carArray.findWinners();
    return winnerArray.map((car) => car.getName()).join(", ");
  }
}

export default RaceController;
