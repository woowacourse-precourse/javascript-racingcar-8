import { MissionUtils } from '@woowacourse/mission-utils';

export default class MoveDecider {
  constructor(randomGenerator = MissionUtils.Random.pickNumberInRange) {
    this.randomGenerator = randomGenerator;
  }

  shouldMove() {
    const randomValue = this.randomGenerator(0, 9);
    return randomValue >= 4;
  }
}
