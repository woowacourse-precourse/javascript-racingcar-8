import { createCar } from "./Car.js";

export function createCars(carNames) {
  return carNames.map((name) => createCar(name));
}

export function determineWinner(cars) {
  const maxPosition = Math.max(...cars.map((car) => car.position));
  return cars.filter((car) => car.position === maxPosition);
}
