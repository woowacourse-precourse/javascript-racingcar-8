export const createCar = (name) => ({
  name,
  position: 0,
});

export const moveCar = (car) => ({
  ...car,
  position: car.position + 1,
});

export const checkCanMove = (randomNumber) => randomNumber >= 4;
