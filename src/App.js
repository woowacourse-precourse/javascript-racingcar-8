import { Console } from "@woowacourse/mission-utils";
import { RacingGame } from "./RacingGame.js";

class App {
  async run() {
    Console.print(
      "경주할 자동차 이름을 입력하세요.(이름은 쉼표(,) 기준으로 구분)"
    );
    try {
      const nameLine = await Console.readLineAsync("");
      Console.print("시도할 횟수는 몇 회인가요?");
      const attemptLine = await Console.readLineAsync("");

      const game = new RacingGame(nameLine, attemptLine);
      const result = game.playAllRounds();

      this.#printExecutionHeader();
      this.#printBoards(result.boards);
      this.#printWinners(result.winners);
    } catch (error) {
      const message =
        error?.message ?? "[ERROR] 알 수 없는 오류가 발생했습니다.";
      Console.print(message);
      throw error;
    }
  }

  #printExecutionHeader() {
    Console.print("");
    Console.print("실행 결과");
  }

  #printBoards(boards) {
    for (const board of boards) {
      for (const line of board) {
        Console.print(line);
      }
      Console.print("");
    }
  }

  #printWinners(winners) {
    const line = `최종 우승자 : ${winners.join(", ")}`;
    Console.print(line);
  }
}

export default App;
