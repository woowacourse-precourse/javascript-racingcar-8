import { MissionUtils } from "@woowacourse/mission-utils";
import InputView from "./View/InputView.js";

// Controller 역할을 수행합니다.
class App {
  async run() {
    try {
      const CAR_NAMES = await InputView.readCarNames();
      console.log(CAR_NAMES);
      const TRY_COUNT = await InputView.readTryCount();
      console.log(TRY_COUNT);
    }
    catch (error) {
      MissionUtils.Console.print(`[ERROR] ${error.message}`);
    }
  }
}

export default App;
