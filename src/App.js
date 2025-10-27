import { Console } from "@woowacourse/mission-utils";
import InputView from "./view/InputView.js";
import OutputView from "./view/OutputView.js";
import CarRacing from "./service/CarRacing.js";

class App {
  async run() {
    try {
      const names = await InputView.readCarNames();
      const tryCount = await InputView.readTryCount();

      const game = new CarRacing(names, tryCount);
      const winners = await game.start();

      OutputView.printWinners(winners);
    } catch (error) {
      Console.print(error.message);

      //애플리케이션 종료 및 예외 처리 기능 테스트
      throw error; 
    }
  }
}

export default App;