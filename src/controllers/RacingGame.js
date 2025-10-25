import Car from '../models/Car.js';
import { shouldMoveForward } from '../utils/index.js';

export const createCars = (carNames) => {
  return carNames.map((name) => new Car(name));
};

export const playOneRound = (cars) => {
  cars.forEach((car) => {
    if (shouldMoveForward()) {
      car.move();
    }
  });
};

export const playRacing = (cars, attemptCount) => {
  for (let i = 0; i < attemptCount; i += 1) {
    playOneRound(cars);
  }
};
