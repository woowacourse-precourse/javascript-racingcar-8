import InputReader from "../view/InputReader.js";
import GameRecord from "./GameRecord.js";
import CarsNameParser from "./parser/CarsNameParser.js";
import Car from "../model/Car.js";
import GameExecutor from "./GameExecutor.js";

class GameController {
  #cars = [];
  #gameNumber;
  #gameRecord;

  async run() {
    // get user input
    const inputReader = new InputReader();
    const carsNameString = await inputReader.readCarsName();
    const gameNumber = await inputReader.readTrialCount();
    this.#gameNumber = gameNumber;

    // parse user input
    const carsNameParser = new CarsNameParser();
    const cars = carsNameParser.parse(carsNameString);
    cars.forEach((value, index) => {
      this.#cars[index] = new Car(index, value, null);
    });

    // execute game process
    const gameExecutor = new GameExecutor();
    this.#gameRecord = new GameRecord(cars.length);
    Array.from({ length: this.#gameNumber }).forEach(() => {
      gameExecutor.execute(this.#cars);
      this.#gameRecord.record(this.#cars);
    });
  }
}

export default GameController;
