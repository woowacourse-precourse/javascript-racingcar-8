import { ACTION } from "../controller/constants/movement.constants.js";
import WinnerCalculator from "../controller/utils/WinnerCalculator.js";

class RaceRecord {
  #record;
  constructor(cars) {
    this.#record = cars.map((car) => {
      return {
        name: car.getName(),
        value: 0,
      };
    });
  }

  record(cars) {
    this.#record.forEach((_, index) => {
      if (cars[index].getValue() === ACTION.FORWARD) {
        this.#record[index].value++;
      }
      cars[index].setValue(ACTION.STAY);
    });
  }

  getRecord() {
    return this.#record;
  }

  getWinners() {
    const winnerCalculator = new WinnerCalculator();
    return winnerCalculator.calculate(this.#record);
  }
}

export default RaceRecord;
