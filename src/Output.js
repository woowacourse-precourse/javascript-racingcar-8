import { Console } from "@woowacourse/mission-utils";

export const printRoundResult = (cars) => {
  cars.forEach((car) => {
    Console.print(`${car.name} : ${"-".repeat(car.position)}`);
  });
  Console.print("");
};

export const printWinners = (winners) => {
  Console.print(`최종 우승자 : ${winners.join(", ")}`);
};
