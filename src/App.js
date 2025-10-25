import { MissionUtils } from "@woowacourse/mission-utils";
import { racingCarInputParser } from "./parser.js";

class App {
  async run() {
    try {
      let racingCarInput = await MissionUtils.Console.readLineAsync(
        "경주할 자동차 이름을 입력하세요.(이름은 쉼표(,) 기준으로 구분)\n"
      );

      MissionUtils.Console.print(racingCarInputParser(racingCarInput));
    } catch (error) {
      MissionUtils.Console.print(`[ERROR] : ${error.message}`);
    }
  }
}

export default App;
