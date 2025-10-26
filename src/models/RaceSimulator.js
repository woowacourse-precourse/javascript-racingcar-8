import { createCars, runOneStep } from './utils/raceUtils.js';
import { validatePositiveInteger } from '../utils/validators.js';

class RaceSimulator {
  #cars;
  #remainingAttempts;

  constructor(carNames, attemptCount) {
    this.#cars = createCars(carNames);
    validatePositiveInteger(attemptCount);
    this.#remainingAttempts = attemptCount;
  }

  #getCurrentPositions() {
    return this.#cars.map((car) => [car.getName(), car.getPosition()]);
  }

  executeStep() {
    this.#remainingAttempts -= 1;
    runOneStep(this.#cars);
    return this.#getCurrentPositions();
  }

  hasRemainingAttempts() {
    return this.#remainingAttempts > 0;
  }

  getRaceWinners() {
    const maxDistance = Math.max(...this.#cars.map((car) => car.getPosition()));
    return this.#cars
      .filter((car) => car.getPosition() === maxDistance)
      .map((car) => car.getName());
  }
}

export default RaceSimulator;
