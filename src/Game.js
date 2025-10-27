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
}

export default Game;