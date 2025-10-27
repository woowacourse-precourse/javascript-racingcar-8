import Car from "../domain/Car.js";
import RandomUtil from "../utils/RandomUtil.js";
import OutputView from "../View/OutputView.js";

class RacingGame {
    constructor(carNames, tryCount) {
        this.cars = carNames.map((name) => new Car(name));
        this.tryCount = tryCount;
    }

    start() {
        OutputView.printResultTitle();
        for(let i = 0; i < this.tryCount; i++) {
            this.moveAllCars();
            OutputView.printRound(this.cars);
        }
    }

    moveAllCars() {
        this.cars.forEach((car) => {
            const randomValue = RandomUtil.getRamdomNumber();
            if(randomValue >= 4)
                car.moveForward();
        });
    }
}

export default RacingGame;