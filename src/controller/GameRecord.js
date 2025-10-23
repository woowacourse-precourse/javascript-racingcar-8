import { ACTION } from "./constants/movement.constants.js";

class GameRecord {
  #record;
  constructor(cars) {
    this.#record = new Array(cars.length).map((value, index) => {
      return {
        name: value.getName(),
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

  getWinner() {
    const winnerCalculator = new WinnerCalculator();
  }
}

export default GameRecord;
