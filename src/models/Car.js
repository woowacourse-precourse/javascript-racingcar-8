export default class Car {
  static MIN_RANDOM_TO_MOVE = 4;
  static MOVE_DISTANCE = 1;
  static DISTANCE_SYMBOL = "-";

  constructor(name) {
    this.name = name;
    this.distance = 0;
  }

  move(randomValue) {
    if (randomValue >= Car.MIN_RANDOM_TO_MOVE)
      this.distance += Car.MOVE_DISTANCE;
  }

  getName() {
    return this.name;
  }

  getDistance() {
    return this.distance;
  }

  getStatus() {
    return `${this.name} : ${Car.DISTANCE_SYMBOL.repeat(this.distance)}`;
  }
}
