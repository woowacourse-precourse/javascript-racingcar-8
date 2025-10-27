import { Console } from "@woowacourse/mission-utils";

const OutputView = {
  printRoundResult(cars) {
    cars.forEach((car) => {
      Console.print(`${car.name} : ${"-".repeat(car.getPosition())}`);
    });
    Console.print("");
  },

  printWinner(winners) {
    Console.print(`최종 우승자 : ${winners.join(", ")}`);
  },
};

export default OutputView;
