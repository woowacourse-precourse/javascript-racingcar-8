import Car from '../domains/Car.js';

class RaceCarFactory {
  static createCars(carNames) {
    const splitNames = carNames.split(',');
    return splitNames.map((name) => new Car(name.trim()));
  }
}

export default RaceCarFactory;
