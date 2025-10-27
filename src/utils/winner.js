import { Console } from "@woowacourse/mission-utils";

export function getWinners(cars) {
  const maxLocation = Math.max(...cars.map((car) => car.location));

  return cars
    .filter((car) => car.location === maxLocation)
    .map((car) => car.name);
}

export function printWinners(winners) {
  Console.print(`최종 우승자 : ${winners.join(", ")}`);
}
