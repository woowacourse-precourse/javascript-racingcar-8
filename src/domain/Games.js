class Game {
  static createCars(carNames) {
    const cars = [];
    for (const name of carNames) {
      cars.push({ name, pos: 0 });
    }
    return cars;
  }

  static advance(car) {
    car.pos += 1;
  }
}

export default Game;
