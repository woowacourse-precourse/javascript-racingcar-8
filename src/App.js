import { Console } from "@woowacourse/mission-utils";
import { EXPLAIN } from "./constants.js";
import inputValidator from "./utils/inputValidator";
class App {
  async run() {
    Console.print(EXPLAIN.carName);
    const input = await Console.readLineAsync();
    const carNames = inputValidator.validateCarName(input);
    
    
  }
}

export default App;
