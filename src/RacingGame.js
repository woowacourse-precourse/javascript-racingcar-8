import { Random } from "@woowacourse/mission-utils";
import { ERROR } from "./constants/messages";

const MOVE_THRESHOLD = 4;
const RANDOM_MIN = 0;
const RANDOM_MAX = 9;

export class RacingGame {
  #cars;
  #attempts;

  constructor(nameLine, attemptLine) {
    const names = this.#parseNames(nameLine);
    const attempts = this.#parseAttempts(attemptLine);
    this.#cars = names.map((name) => ({ name, position: 0 }));
    this.#attempts = attempts;
  }

  playAllRounds() {
    const boards = [];
    for (let round = 0; round < this.#attempts; round += 1) {
      this.#playOneRound();
      boards.push(this.#formatBoard());
    }
    const winners = this.#determineWinners();
    return { boards, winners };
  }

  #playOneRound() {
    for (const car of this.#cars) {
      const randomValue = Random.pickNumberInRange(RANDOM_MIN, RANDOM_MAX);
      if (randomValue >= MOVE_THRESHOLD) {
        car.position += 1;
      }
    }
  }

  #formatBoard() {
    const lines = [];
    for (const car of this.#cars) {
      const hyphens = "-".repeat(car.position);
      lines.push(`${car.name} : ${hyphens}`);
    }
    return lines;
  }

  #determineWinners() {
    const max = this.#cars.reduce((maxDistance, car) => {
      if (car.position > maxDistance) return car.position;
      return maxDistance;
    }, 0);
    const names = [];
    for (const car of this.#cars) {
      if (car.position === max) {
        names.push(car.name);
      }
    }
    return names;
  }

  #parseNames(nameLine) {
    const raw = (nameLine ?? "").trim();
    if (raw === "") {
      throw new Error(ERROR.EMPTY_NAMES);
    }

    const nameTokens = raw.split(",").map((s) => s.trim());

    for (const nameToken of nameTokens) {
      if (nameToken === "") {
        throw new Error(ERROR.EMPTY_NAME_TOKEN);
      }
      if (nameToken.length > 5) {
        throw new Error(ERROR.NAME_TOO_LONG);
      }
    }

    return nameTokens;
  }

  #parseAttempts(attemptLine) {
    const raw = (attemptLine ?? "").trim();

    if (!/^-?\d+$/.test(raw)) {
      throw new Error(ERROR.ATTEMPTS_NAN);
    }

    const randomValue = Number(raw);

    if (!Number.isSafeInteger(randomValue) || randomValue <= 0) {
      throw new Error(ERROR.ATTEMPTS_POSITIVE);
    }
    return randomValue;
  }
}
