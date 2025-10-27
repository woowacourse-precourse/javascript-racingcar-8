import Car from "./Car.js";

class Game {
  constructor(carNames) {
    this.cars = carNames.map((name) => new Car(name));
  }

  playRound() {
    this.cars.forEach((car) => {
      car.move();
    });
  }

  getRoundResult() {
    return this.cars.map((car) => ({
      name: car.name,
      position: car.position,
    }));
  }

  getWinners() {
    const maxPosition = Math.max(...this.cars.map((car) => car.position));

    const winners = this.cars
      .filter((car) => car.position === maxPosition)
      .map((car) => car.name);

    return winners;
  }
}

export default Game;