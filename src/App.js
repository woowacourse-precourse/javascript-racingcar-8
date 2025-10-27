import { MissionUtils } from "@woowacourse/mission-utils";
import InputView from "./View/InputView.js";

// Controller 역할을 수행합니다.
class App {
  async run() {
    try {
      // 자동차 이름과 시도 횟수를 입력받습니다.
      const CAR_NAMES = await InputView.readCarNames();
      const TRY_COUNT = await InputView.readTryCount();

      // 게임을 시작합니다.
      const GAME = new RacingGame(CAR_NAMES, TRY_COUNT);
      
      MissionUtils.Console.print("\n실행 결과");
      
    }
    catch (error) {
      MissionUtils.Console.print(`[ERROR] ${error.message}`);
    }
  }
}

export default App;
