import { Console } from "@woowacourse/mission-utils";
import { RacingGame } from "./RacingGame.js";
import { ERROR, PROMPT } from "./constants/messages.js";

class App {
  async run() {
    Console.print(PROMPT.ASK_NAMES);
    try {
      const nameLine = await Console.readLineAsync("");
      Console.print(PROMPT.ASK_ATTEMPTS);
      const attemptLine = await Console.readLineAsync("");

      const game = new RacingGame(nameLine, attemptLine);
      const result = game.playAllRounds();

      this.#printExecutionHeader();
      this.#printBoards(result.boards);
      this.#printWinners(result.winners);
    } catch (error) {
      const message = error?.message ?? ERROR.UNKNOWN;
      Console.print(message);
      throw error;
    }
  }

  #printExecutionHeader() {
    Console.print("");
    Console.print(PROMPT.EXEC_HEADER);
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
