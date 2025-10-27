import { Random } from "@woowacourse/mission-utils";
import { FORWARD_THRESHOLD, MOVE_SYMBOL } from "./constants.js";
import { OutputManager } from "./OutputManager.js";

export default class Car {
  #name;
  #distance = 0;

  constructor(name) {
    this.#name = name;
  }

  getName() {
    return this.#name;
  }

  #pickRandomNumber() {
    return Random.pickNumberInRange(0, 9);
  }

  move() {
    const isMovable = this.#pickRandomNumber() >= FORWARD_THRESHOLD;
    if (isMovable) {
      this.#distance++;
    }
  }

  getCurrentDistance() {
    return this.#distance;
  }

  printResult() {
    OutputManager.print(
      `${this.#name} : ${MOVE_SYMBOL.repeat(this.#distance)}`
    );
  }
}
