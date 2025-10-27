export class Car {
  constructor(name) {
    this.name = name;
    this.pos = 0;
  }

  move() {
    this.pos += 1;
  }

  toBar() {
    return "-".repeat(this.pos);
  }
}
