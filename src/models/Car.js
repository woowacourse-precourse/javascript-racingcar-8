class Car {
  constructor(name, position = 0) {
    this.name = name;
    this.position = position;
  }

  advance() {
    this.position += 1;
  }

  getName() {
    return this.name;
  }

  getPosition() {
    return this.position;
  }
}

export default Car;
