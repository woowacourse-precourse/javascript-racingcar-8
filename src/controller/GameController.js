import InputReader from "../view/InputReader.js";
import GameRecord from "./GameRecord.js";

class GameController {
  constructor(cars, gameNumber) {
    this.cars = cars;
    this.gameNumber = gameNumber;
    // this.gameRecord = new GameRecord(cars.length, gameNumber);
  }

  async run() {
    const inputReader = new InputReader();
    const carsNameString = await inputReader.readCarsName();
    const gameNumber = await inputReader.readTrialCount();
  }
}

export default GameController;
