import { Console } from "@woowacourse/mission-utils";

export function race(cars, rounds) {
  for (let i = 0; i < rounds; i++) {
    cars.forEach((car) => car.move());
    printRaceStatus(cars);
  }
}

function printRaceStatus(cars) {
  cars.forEach((car) => {
    Console.print(`${car.name} : ${car.getLocation()}`);
  });
  Console.print("");
}
