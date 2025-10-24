import { Console } from "@woowacourse/mission-utils";
import { getRandomResult } from "./getRandomResult.js";
class App {
  async run() {
    Console.print(`${getRandomResult()}`);
  }
}

export default App;
