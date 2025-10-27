import InputView from "./InputView.js";
import Validator from "./Validator.js";

class App {
  async run() {
    const carNames = await InputView.readCarNames();
    Validator.validateCarNames(carNames);
  }
}

export default App;
