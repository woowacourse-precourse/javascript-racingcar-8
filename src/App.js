import InputView from "./InputView";
class App {
  #inputView;

  constructor() {
    this.#inputView = new InputView();
  }
  async run() {
    const carNames = await this.#getCarNames();
    const rounds = await this.#getRounds();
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
