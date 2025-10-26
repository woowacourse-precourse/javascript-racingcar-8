export const getWinners = (racingCars) => {
  const maxPosition = Math.max(
    ...racingCars.map((racingCar) => racingCar.getPosition())
  );

  return racingCars
    .filter((racingCar) => racingCar.getPosition() === maxPosition)
    .map((racingCar) => racingCar.getName());
};
