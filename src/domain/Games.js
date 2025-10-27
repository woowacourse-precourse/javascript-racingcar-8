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

  static playRound(cars, randomDigitPicker, advanceDecider) {
    for (const car of cars) {
      const digit = randomDigitPicker();
      const canAdvance = advanceDecider(digit);
      if (canAdvance) {
        Game.advance(car);
      }
    }
  }

  static runRounds(
    cars,
    totalRounds,
    randomDigitPicker,
    advanceDecider,
    onAfterRound
  ) {
    let roundIndex = 0;
    while (roundIndex < totalRounds) {
      Game.playRound(cars, randomDigitPicker, advanceDecider);

      const roundSnapshot = [];
      for (const car of cars) {
        roundSnapshot.push({ name: car.name, pos: car.pos });
      }

      if (onAfterRound) {
        onAfterRound(roundIndex, totalRounds, roundSnapshot);
      }
      roundIndex += 1;
    }
  }
}

export default Game;
