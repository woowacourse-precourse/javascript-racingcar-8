class Car {
  constructor(name) {
    this.name = name;
    this.position = 0;
  }

  move(num) {
    if (num < 4) {
      return;
    }

    this.position += 1;
  }
}

export default Car;
