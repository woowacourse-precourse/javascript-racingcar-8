import RaceCarFactory from './RaceCarFactory.js';
import RaceStepProcessor from './RaceStepProcessor.js';

class RaceSimulator {
  #cars;
  #remainingAttempts;

  constructor(carNames, attemptCount) {
    this.#cars = RaceCarFactory.createCars(carNames);
    this.#remainingAttempts = attemptCount;
  }

  #getCurrentPositions() {
    return this.#cars.map((car) => [car.getName(), car.getDistance()]);
  }

  executeStep() {
    this.#remainingAttempts -= 1;
    RaceStepProcessor.runOneStep(this.#cars);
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
