import { createCars, runOneStep } from './utils/raceUtils.js';

class RaceSimulator {
  #cars;
  #remainingAttempts;

  constructor(carNames, attemptCount) {
    this.#cars = createCars(carNames);
    this.#remainingAttempts = attemptCount;
  }

  #getCurrentPositions() {
    return this.#cars.map((car) => [car.getName(), car.getDistance()]);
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
    const maxDistance = Math.max(...this.#cars.map((car) => car.getDistance()));
    return this.#cars
      .filter((car) => car.getDistance() === maxDistance)
      .map((car) => car.getName());
  }
}

export default RaceSimulator;
