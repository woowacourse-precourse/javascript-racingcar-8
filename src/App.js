import InputView from './view/InputView.js';
import Car from './model/Car.js';
import CarRacingGame from './model/CarRacingGame.js';

class App {
  async run() {
    const input = new InputView();

    const cars = await input.inputString();
    const gameCount = await input.inputCount();

    const carList = cars.map((car) => new Car(car, 0));

    const game = new CarRacingGame(carList, gameCount);
    game.playGame();
  }
}

export default App;
