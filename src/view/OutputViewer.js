import { Console } from "@woowacourse/mission-utils";

class OutputViewer {
  changeToDash(number) {
    return "-".repeat(number);
  }

  printOutcomeLabel() {
    Console.print("\n실행 결과");
  }

  printRoundResult(gameRecord) {
    const record = gameRecord.getRecord();
    record.forEach((item, _) => {
      const dashedValue = this.changeToDash(item.value);
      Console.print(item.name + " : " + dashedValue);
    });
    Console.print("\n");
  }

  printWinner(gameRecord) {
    const winners = gameRecord.getWinners();
    const winnersName = winners.map((item) => item.name);
    Console.print("최종 우승자 : " + winnersName.join(", "));
  }
}

export default OutputViewer;
