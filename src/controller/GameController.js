import InputReader from "../view/InputReader.js";
import GameRecord from "./GameRecord.js";
import CarsNameParser from "./parser/CarsNameParser.js";
import Car from "../model/Car.js";

class GameController {
  #cars = [];
  #gameNumber;

  async run() {
    const inputReader = new InputReader();
    const carsNameString = await inputReader.readCarsName();
    const gameNumber = await inputReader.readTrialCount();
    this.gameNumber = gameNumber;

    const carsNameParser = new CarsNameParser();
    const cars = carsNameParser.parse(carsNameString);
    cars.forEach((value, index) => {
      this.#cars[index] = new Car(index, value, null);
    });
  }
}

export default GameController;
