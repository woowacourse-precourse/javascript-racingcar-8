import { Random } from '@woowacourse/mission-utils';
import { RANDOM_RULE } from './Constants.js';

//  차 1대의 상태(position)과 움직임(move)를 관리하는 객체

class Car {
  constructor(name) {
    this.name = name;
    this.position = 0;
  }

  move() {
    const randomValue = Random.pickNumberInRange(
      RANDOM_RULE.MIN,
      RANDOM_RULE.MAX,
    );
    const canMove = randomValue >= RANDOM_RULE.MOVE_CONDITION;
    if (canMove) {
      this.position += 1;
    }
  }

  getPosition() {
    return this.position;
  }

  getResult() {
    return {
      name: this.name,
      position: this.position,
    };
  }
}

export default Car;
