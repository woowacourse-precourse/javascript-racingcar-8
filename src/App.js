import { Console } from "@woowacourse/mission-utils";
import { EXPLAIN } from "./constants.js";
import inputValidator from "./utils/inputValidator";
class App {
  async run() {
    try {
    Console.print(EXPLAIN.carName);
    const input = await Console.readLineAsync();
    const carNames = inputValidator.validateCarName(input);
    
    Console.print(EXPLAIN.tryCount);
    const tryInput = await Console.readLineAsync();
    const tryCount = inputValidator.validateTryCount(tryInput);

    const game = new RacingGame(carNames, tryCount);
    await game.start();

    Console.close();
    } catch(error) {
      Console.print(error.message);
      Console.close();
    }
  }
}

export default App;
