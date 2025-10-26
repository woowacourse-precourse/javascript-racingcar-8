import Car from "./Car.js";

export default class Race {
  #cars;

  constructor(cars) {
    this.#cars = cars;
  }

  static ready(names) {
    const cars = names.map((name) => new Car(name));
    return new Race(cars);
  }

  playRound(randomValueFn) {
    this.#cars.forEach((car) => car.move(randomValueFn()));
  }

  getRoundResultLines() {
    return this.#cars.map((car) => car.getStatus());
  }

  winners() {
    const maxDistance = Math.max(...this.#cars.map((car) => car.getDistance()));
    return this.#cars.filter((car) => car.getDistance() === maxDistance);
  }
}
