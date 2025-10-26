import { Random } from '@woowacourse/mission-utils';
import Car from '../../domains/Car.js';
import { validateNameDuplication } from '../../utils/validators.js';
import RACE_CONFIG from '../../constants/raceConfig.js';

export const createCars = (carNames) => {
  const carNameList = carNames.split(',').map((name) => name.trim());
  validateNameDuplication(carNameList);
  return carNameList.map((name) => new Car(name));
};

export const runOneStep = (cars) => {
  cars.forEach((car) => {
    if (
      Random.pickNumberInRange(RACE_CONFIG.MIN_RANDOM_VALUE, RACE_CONFIG.MAX_RANDOM_VALUE) >=
      RACE_CONFIG.MOVE_THRESHOLD
    ) {
      car.move();
    }
  });
};
