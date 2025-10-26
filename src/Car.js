import * as MissionUtils from "@woowacourse/mission-utils";

class Car {
  constructor(name) {
    this.name = name;
    this.position = 0;
  }

  move() {
    const randomDistance = MissionUtils.Random.pickNumberInRange(0, 9);
    if (randomDistance >= 4) {
      this.position++;
    }
  }

  display() {
    return `${this.name} : ${"-".repeat(this.position)}`;
  }

  getPosition() {
    return this.position;
  }
}

export default Car;
