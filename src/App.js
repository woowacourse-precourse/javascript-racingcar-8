import InputView from "./InputView.js";
import Validator from "./Validator.js";

class App {
  async run() {
    const cars = await InputView.readCarNames();
    Validator.CarNames(cars);

    const rounds = await InputView.readRaceRounds();
    Validator.RaceRounds(rounds);
  }
}

export default App;
