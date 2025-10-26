import Car from '../models/Car.js';
import { Random } from '../utils/index.js';

export const createCars = (carNames) => {
  return carNames.map((name) => new Car(name));
};

export const playOneRound = (cars) => {
  cars.forEach((car) => {
    if (Random.shouldMoveForward()) {
      car.move();
    }
  });
};

export const playRacing = (cars, attemptCount) => {
  for (let i = 0; i < attemptCount; i += 1) {
    playOneRound(cars);
  }
};
