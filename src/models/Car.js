export default class Car {
  constructor(name) {
    Car.validateName(name);
    this.name = name;
    this.position = 0;
  }

  static validateName(name) {
    if (!name || name.trim().length === 0) {
      throw new Error('[ERROR] 자동차 이름은 비어 있을 수 없습니다.');
    }
    if (name.length > 5) {
      throw new Error('[ERROR] 자동차 이름은 5자를 초과할 수 없습니다.');
    }
  }

  move() {
    this.position += 1;
  }

  getPosition() {
    return this.position;
  }

  getName() {
    return this.name;
  }
}
