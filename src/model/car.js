class Car {
  #name;
  #position;

  constructor(name, position = 0) {
    this.#name = name;
    this.#position = position;
  }

  getName() {
    return this.#name;
  }

  getPosition() {
    return this.#position;
  }
}

export default Car;
