import { Random } from "@woowacourse/mission-utils";

export const createCars = (names) => {
  return names.split(",").map((name) => ({ name: name.trim(), position: 0 }));
};

export const generateRandomNumber = () => {
  return Random.pickNumberInRange(0, 9);
};

const move = (car) => {
  const randomNumber = generateRandomNumber();
  if (randomNumber >= 4) {
    return { ...car, position: car.position + 1 };
  }
  return car;
};

export const playRound = (cars) => {
  return cars.map((car) => move(car));
};

export const getWinners = (cars) => {
  const position = cars.map((car) => car.position);
  const maxPosition = Math.max(...position);
  return cars
    .filter((car) => car.position === maxPosition)
    .map((car) => car.name);
};
