import { Console } from "@woowacourse/mission-utils";
import { createCars, getWinners, playRound } from "./Racing.js";
import { validateCarName, validateAttemptCount } from "./Validation.js";
import { InputAttemptCount, InputCarName } from "./Input.js";
import { printRoundResult, printWinners } from "./Output.js";

class App {
  async run() {
    try {
      const carNames = await InputCarName();
      validateCarName(carNames);
      const attemptCount = await InputAttemptCount();
      validateAttemptCount(attemptCount);
      let cars = createCars(carNames);
      for (let i = 1; i <= attemptCount; i++) {
        cars = playRound(cars);
        printRoundResult(cars);
      }

      const winners = getWinners(cars);
      printWinners(winners);
    } catch (error) {
      Console.print(error.message);
      throw error;
    }
  }
}

export default App;
