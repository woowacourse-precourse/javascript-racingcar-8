import { Random } from "@woowacourse/mission-utils";

const MOVE_THRESHOLD = 4;
const RANDOM_MIN = 0;
const RANDOM_MAX = 9;

export class RacingGame {
  #cars;
  #attempts;

  constructor(nameLine, attemptLine) {
    const names = this.#parseNames(nameLine);
    const attempts = this.#parseAttempts(attemptLine);
    this.#cars = names.map((name) => ({ name, pos: 0 }));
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
      const n = Random.pickNumberInRange(RANDOM_MIN, RANDOM_MAX);
      if (n >= MOVE_THRESHOLD) {
        car.pos += 1;
      }
    }
  }

  #formatBoard() {
    const lines = [];
    for (const car of this.#cars) {
      const hyphens = "-".repeat(car.pos);
      lines.push(`${car.name} : ${hyphens}`);
    }
    return lines;
  }

  #determineWinners() {
    const max = this.#cars.reduce((acc, c) => {
      if (c.pos > acc) return c.pos;
      return acc;
    }, 0);
    const names = [];
    for (const car of this.#cars) {
      if (car.pos === max) {
        names.push(car.name);
      }
    }
    return names;
  }

  #parseNames(nameLine) {
    const raw = (nameLine ?? "").trim();
    if (raw === "") {
      throw new Error("[ERROR] 자동차 이름이 비어 있습니다.");
    }

    const parts = raw.split(",").map((s) => s.trim());
    if (parts.length === 0) {
      throw new Error("[ERROR] 자동차 이름이 비어 있습니다.");
    }

    for (const p of parts) {
      if (p === "") {
        throw new Error("[ERROR] 빈 이름은 허용되지 않습니다.");
      }
      if (p.length > 5) {
        throw new Error("[ERROR] 자동차 이름은 5자 이하여야 합니다.");
      }
    }

    return parts;
  }

  #parseAttempts(attemptLine) {
    const raw = (attemptLine ?? "").trim();
    if (!/^/.test(raw)) {
      throw new Error("[ERROR] 시도 횟수는 숫자여야 합니다.");
    }
    if (!/^-?\d+$/.test(raw)) {
      throw new Error("[ERROR] 시도 횟수는 숫자여야 합니다.");
    }
    const n = Number(raw);
    if (n <= 0) {
      throw new Error("[ERROR] 시도 횟수는 1 이상이어야 합니다.");
    }
    return n;
  }
}
