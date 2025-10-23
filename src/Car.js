export default class Car {
  static DISTANCE_SYMBOL = "-";

  constructor(name) {
    this.name = name;
    this.distance = 0;
  }

  getStatus() {
    return `${this.name} : ${Car.DISTANCE_SYMBOL.repeat(this.distance)}`;
  }
}
