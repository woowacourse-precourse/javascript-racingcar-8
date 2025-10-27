import { Random } from "@woowacourse/mission-utils";

export default class Car {
  // 생성자
  constructor(name) {
    this.name = name;
    this.location = 0;
  }

  // 메서드
  move() {
    const randomValue = Random.pickNumberInRange(0, 9);

    if (randomValue >= 4) {
      this.location += 1;
    }
  }

  getLocation() {
    return "-".repeat(this.location);
  }
}
