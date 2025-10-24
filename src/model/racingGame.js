import Car from './car.js';

class RacingGame {
  #cars;

  constructor(carNames) {
    if (Array.isArray(carNames) && carNames.length > 0 &&
        typeof carNames[0] === 'string') {
      this.#cars = carNames.map(name => new Car(name));
    } else {
      this.#cars = carNames;
    }
  }

  playRound(randomGenerator) {
    const newCars = this.#cars.map(car => {
      const randomValue = randomGenerator();
      return car.move(randomValue);
    });

    return new RacingGame(newCars);
  }

  getWinners() {
    const maxPosition = this.#getMaxPosition();
    return this.#cars.filter(car => car.getPosition() === maxPosition)
        .map(car => car.getName());
  }

  #getMaxPosition() {
    return Math.max(...this.#cars.map(car => car.getPosition()));
  }

  getCars() {
    return [...this.#cars];
  }
}

export default RacingGame;
