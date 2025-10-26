class Car {
  name;
  dashCount;

  constructor(name) {
    this.name = name;
    this.dashCount = 0;
  }

  move(randomValue) {
    if (randomValue >= 4) {
      this.dashCount += 1;
    }
  }

  getName() {
    return this.name;
  }

  getDashCount() {
    return this.dashCount;
  }
}

export default Car;
