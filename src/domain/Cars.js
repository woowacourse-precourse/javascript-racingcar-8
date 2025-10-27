import Car from './Car.js';

class Cars {
  #cars;

  constructor(names) {
    this.#cars = names.map(name => new Car(name));
  }

  moveAll(randomValues) {
    this.#cars.forEach((car, index) => {
      car.move(randomValues[index]);
    });
  }

  getCars() {
    return this.#cars;
  }

  getWinners() {
    const maxPosition = this.#getMaxPosition();
    return this.#cars.filter(car => car.getPosition() === maxPosition);
  }

  #getMaxPosition() {
    return Math.max(...this.#cars.map(car => car.getPosition()));
  }
}

export default Cars;