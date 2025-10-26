import InputReader from "../view/InputReader.js";
import RaceRecord from "../model/RaceRecord.js";
import CarsNameParser from "./utils/CarsNameParser.js";
import Car from "../model/Car.js";
import RaceExecutor from "./RaceExecutor.js";
import OutputViewer from "../view/OutputViewer.js";

class RaceController {
  #cars = [];
  #gameNumber;
  #raceRecord;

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
      const raceExecutor = new RaceExecutor();
      this.#raceRecord = new RaceRecord(this.#cars);
      const outputViewer = new OutputViewer();
      outputViewer.printOutcomeLabel();
      Array.from({ length: this.#gameNumber }).forEach(() => {
        raceExecutor.execute(this.#cars);
        this.#raceRecord.record(this.#cars);
        outputViewer.printRoundResult(this.#raceRecord);
      });
      outputViewer.printWinner(this.#raceRecord);
    } catch (error) {
      throw error;
    }
  }
}

export default RaceController;
