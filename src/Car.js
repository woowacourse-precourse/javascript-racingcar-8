class Car {
  #name;
  #dashCount;
  constructor(name) {
    this.#name = name;
    this.#dashCount = 0;
  }

  attemptMove(randomValue) {
    if (randomValue >= 4) {
      this.#dashCount++;
    }
  }

  getCarName() {
    return this.#name;
  }

  getDashCount() {
    return this.#dashCount;
  }

  getStatus() {
    return `${this.#name} : ${"-".repeat(this.#dashCount)}`;
  }
}

export default Car;
