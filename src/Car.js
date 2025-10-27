import { MissionUtils } from "@woowacourse/mission-utils";
import { MOVE_THRESHOLD, RANDOM_MIN, RANDOM_MAX } from "./Constants.js";

class Car {
  constructor(name) {
    this.name = name;
    this.position = 0;
  }

  move() {
    const randomNumber = MissionUtils.Random.pickNumberInRange(
      RANDOM_MIN,
      RANDOM_MAX
    );

    if (randomNumber >= MOVE_THRESHOLD) {
      this.position += 1;
    }
  }

  getStateString() {
    const dashes = "-".repeat(this.position);
    return `${this.name} : ${dashes}`;
  }
}

export default Car;
