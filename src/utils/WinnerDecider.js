export default class WinnerDecider {
  static getWinners(cars) {
    const maxPosition = Math.max(...cars.map((car) => car.getPosition()));
    const winners = cars
      .filter((car) => car.getPosition() === maxPosition)
      .map((car) => car.getName());
    return winners;
  }
}
