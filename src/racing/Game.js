import { Car } from "./Car.js";

export class Game {
  constructor(names) {
    this.cars = names.map((n) => new Car(n));
  }
}
