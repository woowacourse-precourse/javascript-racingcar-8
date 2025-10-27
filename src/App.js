import InputView from "./InputView.js";
import Validator from "./Validator.js";
import Car from "./Car.js";
import RacingGame from "./RacingGame.js";

class App {
  async run() {
    try {
      const cars = await InputView.readCarNames();
      Validator.CarNames(cars);

      const rounds = await InputView.readRaceRounds();
      Validator.RaceRounds(rounds);

      const carObjects = cars
        .split(",")
        .map((name) => name.trim())
        .map((name) => new Car(name));
      const game = new RacingGame(carObjects, rounds);

      console.log("\n실행 결과");
      game.start();
    } catch (error) {
      throw new Error(error.message);
    }
  }
}

export default App;
