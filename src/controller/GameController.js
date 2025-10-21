import InputReader from "../view/InputReader.js";
import GameRecord from "./GameRecord.js";

class GameController {
  constructor(cars, gameNumber) {
    this.cars = cars;
    this.gameNumber = gameNumber;
    // this.gameRecord = new GameRecord(cars.length, gameNumber);
  }

  run() {
    const inputReader = new InputReader();
    const carsNameString = inputReader.readCarsName();
    const gameNumber = inputReader.readTrialCount();
  }
}

export default GameController;
