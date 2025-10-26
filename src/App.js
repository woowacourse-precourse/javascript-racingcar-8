import InputView from './view/InputView.js';
import Car from './model/Car.js';

class App {
  async run() {
    const input = new InputView();

    const cars = await input.inputString();
    const gameCount = await input.inputCount();

    const carList = cars.map((car) => new Car(car, 0));
  }
}

export default App;
