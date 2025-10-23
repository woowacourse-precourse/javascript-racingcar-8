import { ACTION } from "../controller/constants/movement.constants.js";

class Car {
  #value = ACTION.STAY;

  constructor(index, name) {
    this.index = index;
    this.name = name;
  }

  getName() {
    return this.name;
  }

  getValue() {
    return this.#value;
  }

  setValue(action) {
    this.#value = action;
  }
}

export default Car;
