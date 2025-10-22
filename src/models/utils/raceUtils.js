import { Random } from '@woowacourse/mission-utils';
import Car from '../../domains/Car.js';

export const createCars = (carNames) => {
  const splitNames = carNames.split(',');
  return splitNames.map((name) => new Car(name.trim()));
};

export const runOneStep = (cars) => {
  cars.forEach((car) => {
    if (Random.pickNumberInRange(0, 9) >= 4) {
      car.move();
    }
  });
};
