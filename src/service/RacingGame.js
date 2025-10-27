import MoveDecider from '../utils/MoveDecider.js';

export default class RacingGame {
  constructor(cars, moveDecider = new MoveDecider()) {
    this.cars = cars;
    this.moveDecider = moveDecider;
    this.roundResults = [];
  }

  play(roundCount, view) {
    for (let i = 0; i < roundCount; i += 1) {
      this.playRound();
      if (view) view.renderRound(this.cars);
    }
  }

  playRound() {
    this.cars.forEach((car) => {
      if (this.moveDecider.shouldMove()) {
        car.move();
      }
    });
    this.roundResults.push(this.cars.map((c) => c.getPosition()));
  }

  getCars() {
    return this.cars;
  }

  getRoundResults() {
    return this.roundResults;
  }
}
