import { Random } from "@woowacourse/mission-utils";
import OutputView from "../view/OutputView.js";
import Car from "../model/Car.js";

class CarRacing {
  constructor(names, tryCount) {
    this.cars = names.map((name) => new Car(name));
    this.tryCount = tryCount;
  }

  async start() {
    OutputView.printResultTitle();

    for (let i = 0; i < this.tryCount; i++) {
      this.cars.forEach((car) => {
        const random = Random.pickNumberInRange(0, 9);
        if (random >= 4) car.move();
      });
      OutputView.printRound(this.cars);
    }

    return this.getWinners();
  }

  getWinners() {
    const maxPosition = Math.max(...this.cars.map((car) => car.position));
    return this.cars.filter((car) => car.position === maxPosition).map((car) => car.name);
  }
}

export default CarRacing;