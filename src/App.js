import { Console } from "@woowacourse/mission-utils";

export const input = (message) => Console.readLineAsync(message);
export const output = (message) => Console.print(message);

class App {
  async run() {
    try {
    } catch (error) {
      Console.print(`[ERROR] ${error.message}`);
    }
  }
}

export default App;
