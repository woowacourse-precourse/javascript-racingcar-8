import InputView from './view/InputView.js';
import OutputView from './view/OutputView.js';
import Car from './model/Car.js';
import CarRacingGame from './model/CarRacingGame.js';
import { ValidateCarNames, ValidateCount } from './util/validation.js';

class App {
  playRace(game) {
    const output = new OutputView();

    output.printStartMessage();
    for (let i = 0; i < game.getGameCount(); i++) {
      game.playOneTurn();
      output.printCurrentTurnResult(game.getCarList());
    }

    output.printWinner(game.getWinners());
  }

  async run() {
    const input = new InputView();

    const cars = await input.inputString();
    ValidateCarNames(cars);
    const gameCount = await input.inputCount();
    ValidateCount(gameCount);

    const carList = cars.map((car) => new Car(car));

    const game = new CarRacingGame(carList, gameCount);
    this.playRace(game);
  }
}

export default App;
