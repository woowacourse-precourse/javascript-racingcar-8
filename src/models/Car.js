import { MissionUtils } from '@woowacourse/mission-utils';

class Car {
  constructor(name) {
    this.name = name;
    this.advances = 0;
  }

  playOneRound() {
    if (MissionUtils.Random.pickNumberInRange(0, 9) >= 4) {
      this.advances++;
    }
  }

  printAdvances() {
    MissionUtils.Console.print(`${this.name} : ${'-'.repeat(this.advances)}`);
  }
}

export default Car;
