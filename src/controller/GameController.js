import InputReader from "../view/InputReader.js";
import GameRecord from "./GameRecord.js";
import CarsNameParser from "./parser/CarsNameParser.js";
import Car from "../model/Car.js";
import GameExecutor from "./GameExecutor.js";
import OutputViewer from "../view/OutputViewer.js";

class GameController {
  #cars = [];
  #gameNumber;
  #gameRecord;

  async run() {
    try {
      // get user input
      const inputReader = new InputReader();
      const carsNameString = await inputReader.readCarsName();
      const gameNumber = await inputReader.readTrialCount();
      this.#gameNumber = gameNumber;

      // parse user input
      const carsNameParser = new CarsNameParser();
      const carsNameArray = carsNameParser.parse(carsNameString);
      carsNameArray.forEach((value, index) => {
        this.#cars[index] = new Car(index, value, null);
      });

      // execute game process
      const gameExecutor = new GameExecutor();
      this.#gameRecord = new GameRecord(this.#cars);
      const outputViewer = new OutputViewer();
      outputViewer.printOutcomeLabel();
      Array.from({ length: this.#gameNumber }).forEach(() => {
        gameExecutor.execute(this.#cars);
        this.#gameRecord.record(this.#cars);
        outputViewer.printRoundResult(this.#gameRecord);
      });
      outputViewer.printWinner(this.#gameRecord);
    } catch (error) {
      throw error;
    }
  }
}

export default GameController;
