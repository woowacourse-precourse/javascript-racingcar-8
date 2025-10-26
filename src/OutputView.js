import { MissionUtils } from "@woowacourse/mission-utils";

class OutputView {
  static printWinner(winner) {
    const winnerStr = winner.join(", ");
    MissionUtils.Console.print(`\n최종 우승자 : ${winnerStr}`);
  }

  static printGameResult(result) {
    MissionUtils.Console.print("\n실행 결과");
    MissionUtils.Console.print(result);
  }

  static printError(message) {
    MissionUtils.Console.print(`${message}`);
  }
}

export default OutputView;
