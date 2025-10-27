import { Random } from "@woowacourse/mission-utils";
import { Car } from "./Car.js";

const MOVE_THRESHOLD = 4;

function shouldMove(moveCount) {
  return moveCount >= MOVE_THRESHOLD;
}

function roll() {
  return Random.pickNumberInRange(0, 9);
}

function applyTurn(car) {
  const count = roll();
  if (shouldMove(count)) {
    car.move();
  }
}

export class Game {
  constructor(names) {
    this.cars = names.map((n) => new Car(n));
  }

  playOneTurn() {
    for (const car of this.cars) {
      applyTurn(car);
    }
    return this.cars.map((c) => `${c.name} : ${c.toBar()}`);
  }

  play(turns) {
    const snapshots = [];
    for (let i = 0; i < turns; i += 1) {
      snapshots.push(this.playOneTurn());
    }
    return snapshots;
  }

  winner() {
    const max = Math.max(...this.cars.map((c) => c.pos));
    return this.cars.filter((c) => c.pos === max).map((c) => c.name);
  }
}
