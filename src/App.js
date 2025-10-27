import { MissionUtils } from "@woowacourse/mission-utils";
import InputView from "./View/InputView.js";
import RacingGame from "./Model/RacingGame.js";
import OutputView from "./View/OutputView.js";

// Controller 역할을 수행합니다.
class App {
  #game;

  async run() {
    // 자동차 이름과 시도 횟수를 입력받습니다.
    const CAR_NAMES = await InputView.readCarNames();
    const TRY_COUNT = await InputView.readTryCount();
    this.#game = new RacingGame(CAR_NAMES);

    // 게임을 시작합니다.
    MissionUtils.Console.print("\n실행 결과");
    this.#runGameRounds(TRY_COUNT);

    // 우승자를 출력합니다.
    this.#showWinners();
  }

  #runGameRounds(tryCount) { 
    if (tryCount === 0) {
      return;
    }

    this.#game.playRound();
    OutputView.printRoundResult(this.#game.getCars());
    this.#runGameRounds(tryCount - 1);
  }

  #showWinners() {
    const winners = this.#game.getWinners();
    OutputView.printWinners(winners);
  }
}

export default App;
