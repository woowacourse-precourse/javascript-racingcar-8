import { checkCanMove, createCar, moveCar } from "./Car.js";
import { generateRandomNumbers } from "../utils/random.js";

export function createCars(carNames) {
  return carNames.map((name) => createCar(name));
}

export function determineWinner(cars) {
  const maxPosition = Math.max(...cars.map((car) => car.position));
  return cars.filter((car) => car.position === maxPosition);
}

export function processRound(cars) {
  const randomNumbers = generateRandomNumbers(cars.length);

  return cars.map((car, index) => {
    const canMove = checkCanMove(randomNumbers[index]);
    if (canMove) return moveCar(car);
    return car;
  });
}
