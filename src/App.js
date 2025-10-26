import InputParser from "./InputParser.js";
import InputView from "./InputView.js";
import RacingGame from "./RacingGame.js";
import OutputView from "./OutputView.js";

class App {
  async run() {
    const carNames = await this.#getCarNames();
    const rounds = await this.#getRounds();
    const parsedCarNameList = InputParser.parseCarNames(carNames);
    const game = new RacingGame(parsedCarNameList, rounds);
    OutputView.printStartMessage();
    game.playGame(OutputView.printRoundResult);
    const winner = game.getWinners();
    OutputView.printWinners(winner);
  }
  async #getCarNames() {
    const input = await InputView.readCarNames();
    // TODO 검증 함수 호출
    return input;
  }

  async #getRounds() {
    const input = await InputView.readRounds();
    // TODO 검증 함수 호출 추가
    return input;
  }
}

export default App;
