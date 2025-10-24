import { RULE } from '../constants/rules.js';
import RandomProvider from './RandomProvider.js';

class RaceEngine {
  shouldAdvance() {
    return RandomProvider.pick0to9() >= RULE.MIN_ADVANCE_THRESHOLD;
  }

  playRound(cars) {
    return cars.map((car) => {
      if (this.shouldAdvance()) {
        car.advance();
      }

      return { name: car.getName(), position: car.getPosition() };
    });
  }
}

export default RaceEngine;
