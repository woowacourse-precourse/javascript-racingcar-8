import { MissionUtils } from "@woowacourse/mission-utils";

export default class Car {
  constructor(name) {
    this.name = name;
    this.position = 0;
  }

  getName() {
    return this.name;
  }

  getPosition() {
    return this.position;
  }

  move() {
    if (MissionUtils.Random.pickNumberInRange(0, 9) >= 4) this.position += 1;

    return this.position;
  }
}
