import { Random } from '@woowacourse/mission-utils';
import Car from '../../domains/Car.js';
import { validateNameDuplication } from '../../utils/validators.js';

export const createCars = (carNames) => {
  const splitNames = carNames.split(',');
  validateNameDuplication(splitNames);
  return splitNames.map((name) => new Car(name.trim()));
};

export const runOneStep = (cars) => {
  const MOVE_THRESHOLD = 4;
  const MIN_RANDOM_VALUE = 0;
  const MAX_RANDOM_VALUE = 9;

  cars.forEach((car) => {
    if (Random.pickNumberInRange(MIN_RANDOM_VALUE, MAX_RANDOM_VALUE) >= MOVE_THRESHOLD) {
      car.move();
    }
  });
};
