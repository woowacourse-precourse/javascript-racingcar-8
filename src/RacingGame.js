import Car from './Car.js';

class RacingGame {
  constructor(carNames) {
    this.cars = carNames.map((name) => new Car(name));
    this.snapshots = [];
  }

  play(tryCount) {
    for (let i = 0; i < tryCount; i += 1) {
      this.cars.forEach((car) => car.move());
      this.recordSnapshots();
    }
    return this.snapshots;
  }

  recordSnapshots() {
    this.snapshots.push(this.cars.map((c) => c.getResult()));
  }

  getWinners() {
    const max = Math.max(...this.cars.map((c) => c.getPosition()));
    return this.cars.filter((c) => c.getPosition() === max).map((c) => c.name);
  }
}

export default RacingGame;
