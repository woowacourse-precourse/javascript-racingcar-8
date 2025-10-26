import { Console } from "@woowacourse/mission-utils";
import InputParser from "./InputParser.js";
import InputView from "./InputView.js";
import RacingGame from "./RacingGame.js";

class App {
  #inputView;

  constructor() {
    this.#inputView = new InputView();
  }
  async run() {
    const carNames = await this.#getCarNames();
    const rounds = await this.#getRounds();
    const parsedCarNameList = InputParser.parseCarNames(carNames);
    Console.print(parsedCarNameList);
    const game = new RacingGame(parsedCarNameList, rounds);
    game.playGame();
    const winner = game.getWinners();
    Console.print(`최종 우승자 : ${winner}`);
  }
  async #getCarNames() {
    const input = await this.#inputView.readCarNames();
    // TODO 검증 함수 호출
    return input;
  }

  async #getRounds() {
    const input = await this.#inputView.readRounds();
    // TODO 검증 함수 호출 추가
    return input;
  }
}

export default App;
