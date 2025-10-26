const MOVING_THRESHOLD = 4;

class Car {
  constructor(name) {
    this.name = name;
    this.position = 0;
  }

  move(randomNumber) {
    if (randomNumber >= MOVING_THRESHOLD) {
      this.position += 1;
    }
  }
}
export default Car;
