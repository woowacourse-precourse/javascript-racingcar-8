import { MissionUtils } from "@woowacourse/mission-utils";

function printCarStatus(car) {
  const CAR_NAME = car.getName();
  const CAR_POSITION = car.getPosition();
  const POSITION_BAR = "-".repeat(CAR_POSITION);
  MissionUtils.Console.print(`${CAR_NAME} : ${POSITION_BAR}`);
}

const OutputView = {
  printRoundResult(cars) {
    cars.forEach(printCarStatus);
    MissionUtils.Console.print("");
  },

  printWinners(winners) {
    const WINNER_STRING = winners.join(", ");
    MissionUtils.Console.print(`최종 우승자 : ${WINNER_STRING}`);
  },
};

export default OutputView;