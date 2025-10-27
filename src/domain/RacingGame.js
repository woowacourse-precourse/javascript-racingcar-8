import Cars from './Cars.js';

class RacingGame {
  #cars;
  #rounds;
  #results;

  constructor(carNames, rounds) {
    this.#cars = new Cars(carNames);
    this.#rounds = rounds;
    this.#results = [];
  }

  play(generateRandomValues) {
    for (let i = 0; i < this.#rounds; i++) {
      this.#playRound(generateRandomValues);
    }
  }

  #playRound(generateRandomValues) {
    const randomValues = generateRandomValues();
    this.#cars.moveAll(randomValues);
    this.#saveCurrentState();
  }

  #saveCurrentState() {
    const currentState = this.#cars.getCars().map(car => ({
      name: car.getName(),
      position: car.getPosition()
    }));
    this.#results.push(currentState);
  }

  getResults() {
    return this.#results;
  }

  getWinners() {
    const winners = this.#cars.getWinners();
    return winners.map(car => ({
      name: car.getName(),
      position: car.getPosition()
    }));
  }
}

export default RacingGame;