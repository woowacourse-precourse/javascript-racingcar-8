export function getWinner(cars) {
  const maxLength = Math.max(...cars.map((car) => car.results.length));

  return cars.filter((car) => car.results.length === maxLength);
}
