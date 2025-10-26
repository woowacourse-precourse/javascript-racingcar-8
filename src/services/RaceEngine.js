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

  findWinners(cars) {
    const maxPosition = Math.max(...cars.map((car) => car.getPosition()));

    return cars
      .filter((car) => car.getPosition() === maxPosition)
      .map((car) => car.getName());
  }
}

export default RaceEngine;
