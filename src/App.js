import Car from './Car.js';
import Input from './Input.js';
import Output from './Output.js';
import Race from './Race.js';

class App {
  async run() {
    const carNames = await Input.readCarNames();
    const tryCount = await Input.readTryCount();
    const cars = carNames.map((name) => new Car(name));
    const race = new Race(cars, tryCount);

    race.runRound();

    Output.printRaceResult(race.races);
  }
}

export default App;
