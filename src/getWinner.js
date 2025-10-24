export function getWinner(cars) {
  return cars.reduce((long, b) =>
    b.results.length > long.results.length ? b : long
  );
}
