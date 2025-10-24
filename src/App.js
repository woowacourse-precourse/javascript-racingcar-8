import { MissionUtils } from "@woowacourse/mission-utils";
import InputOutput from "./InputOutput.js";

class App {
  async run() {
    try {

    const carNames = await InputOutput.readCarNames();

    
    }
    catch (error) {
      InputOutput.print(`[ERROR]: ${error.message}`);
    }
  }
}

export default App;
