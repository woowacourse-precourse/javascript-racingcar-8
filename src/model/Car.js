import { ACTION } from "../controller/constants/movement.constants";

class Car {
  #value = ACTION.STAY;

  constructor(index, name) {
    this.index = index;
    this.name = name;
  }

  setValue(action) {
    this.#value = action;
  }
}

export default Car;
