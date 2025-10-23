import { ACTION } from "./constants/movement.constants.js";

class GameRecord {
  #record;
  constructor(playerNumber) {
    this.#record = new Array(playerNumber).fill(0);
  }

  record(cars) {
    this.#record.forEach((_, index) => {
      if (cars[index].getValue() === ACTION.FORWARD) {
        this.#record[index]++;
      }
      cars[index].setValue(ACTION.STAY);
    });
  }
}

export default GameRecord;
