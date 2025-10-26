import { Console } from "@woowacourse/mission-utils";

class OutputView {
  static printStartMessage() {
    Console.print("\n실행 결과");
  }

  static printRoundResult(cars) {
    cars.forEach((car) => {
      Console.print(car.getStatus());
    });
    Console.print("");
  }

  static printWinners(winners) {
    Console.print(`최종 우승자 : ${winners.join(", ")}`);
  }
}

export default OutputView;
