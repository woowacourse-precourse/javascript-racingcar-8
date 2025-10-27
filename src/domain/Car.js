import { CAR_VALIDATION } from "../utils/constant.js";

class Car {
  constructor(name) {
    this._validateName(name);
    this._name = name.trim();
    this._location = 0;
  }

  get name() {
    return this._name;
  }

  get location() {
    return this._location;
  }

  _validateName(name) {
    if (!name || name.trim().length === 0) {
      throw new Error("이름이 공백이에요.");
    }
    if (name.length > CAR_VALIDATION.MAX_NAME_LENGTH) {
      throw new Error("이름은 5자 이하여야 해요.");
    }
    if (name.length < CAR_VALIDATION.MIN_NAME_LENGTH) {
      throw new Error("이름은 1자 이상이어야 해요.");
    }
  }

  move(moving) {
    if (moving <= 0) {
      throw new Error("이동 거리는 0보다 커야 해요.");
    }
    this._location += moving;
  }
}

export default Car;
