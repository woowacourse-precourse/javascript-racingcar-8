import Car from "./Car.js";

class RacingGame {
  constructor(carNames) {
    this.cars = carNames.map((name) => new Car(name));
  }

  runRound() {
    this.cars.forEach((car) => {
      car.move();
    });
  }

  getRoundResult() {
    return this.cars.map((car) => car.getStateString()).join("\n");
  }

  getWinners() {
    const maxPosition = Math.max(...this.cars.map((car) => car.position));

    const winners = this.cars
      .filter((car) => car.position === maxPosition)
      .map((car) => car.name);

    return winners;
  }
}

export default RacingGame;
