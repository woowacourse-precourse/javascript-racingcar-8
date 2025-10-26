import { MissionUtils } from '@woowacourse/mission-utils';
import Car from './models/Car.js';

class App {
  async run() {
    const car = new Car('pobi');
    car.move();
    MissionUtils.Console.print(`${car.getName()} 위치: ${car.getPosition()}`);
  }
}

export default App;
