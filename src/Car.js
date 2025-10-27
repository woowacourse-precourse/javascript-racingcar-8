import { Random } from "@woowacourse/mission-utils";
import { GAME_CONFIG } from "./Constants.js";

class Car {
  constructor(name) {
    this.name = name;
    this.position = 0;
  }
  
  move() {
    const randomNumber = Random.pickNumberInRange(
      GAME_CONFIG.MIN_RANDOM,
      GAME_CONFIG.MAX_RANDOM
    );

    if (randomNumber >= GAME_CONFIG.MOVE_THRESHOLD) {
      this.position += 1;
    }
  }
}

export default Car;