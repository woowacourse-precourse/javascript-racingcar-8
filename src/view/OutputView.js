import { Console } from "@woowacourse/mission-utils";

const OutputView = {
  printResultTitle() {
    Console.print("\n실행 결과");
  },

  printRound(cars) {
    cars.forEach((car) => {
      Console.print(`${car.name} : ${car.getPositionMark()}`);
    });
    Console.print(""); // 줄바꿈
  },

  printWinners(winners) {
    Console.print(`최종 우승자 : ${winners.join(", ")}`);
  },
};

export default OutputView;