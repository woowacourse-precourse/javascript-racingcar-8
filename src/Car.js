const MIN_RANDOM_NUMBER = 4;

class Car {
  constructor(name) {
    this.name = name;
    this.position = 0;
  }

  move(num) {
    if (num < MIN_RANDOM_NUMBER) {
      return;
    }

    this.position += 1;
  }
}

export default Car;
