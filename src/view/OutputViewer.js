import { Console } from "@woowacourse/mission-utils";

class OutputViewer {
  constructor(gameRecord) {
    this.gameRecord = gameRecord;
  }

  changeToDash(number) {
    return "-".repeat(number);
  }

  printOutcomeLabel() {
    Console.print("\n실행 결과");
  }

  printRoundResult() {
    const record = this.gameRecord.getRecord();
    record.forEach((item, _) => {
      const dashedValue = this.changeToDash(item.value);
      Console.print(item.name + " : " + dashedValue);
    });
    Console.print("\n");
  }

  printWinner() {
    const winners = this.gameRecord.getWinners();
    const winnersName = winners.map((item) => item.name);
    Console.print("최종 우승자 : " + winnersName.join(", "));
  }
}

export default OutputViewer;
