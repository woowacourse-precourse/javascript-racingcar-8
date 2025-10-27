import { InputManager } from "./InputManager.js";
import { OutputManager } from "./OutputManager.js";
import { RaceManager } from "./RaceManager.js";

class App {
  async run() {
    try {
      const carNames = await InputManager.readInputSplitWithComma(
        `경주할 자동차 이름을 입력하세요.(이름은 쉼표(,) 기준으로 구분)\n`
      );
      const rounds = await InputManager.readInputNumber(
        `\n시도할 횟수는 몇 회인가요?\n`
      );
      const raceManager = new RaceManager(carNames, rounds);
      raceManager.startRace();
      const winners = raceManager.getWinner();
      OutputManager.print(`최종 우승자 : ${winners.join(", ")}`);
    } catch (err) {
      throw err;
    }
  }
}

export default App;
