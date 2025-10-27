import Car from "../domain/Car.js";
import RandomUtil from "../utils/RandomUtil.js";

class RacingGame {
    constructor(carNames, tryCount) {
        this.cars = carNames.map((name) => new Car(name));
        this.tryCount = tryCount;
    }

    moveAllCar() {
        this.cars.forEach((car) => {
            const randomValue = RandomUtil.getRamdomNumber();
            if(randomValue >= 4)
                car.moveForward();
        });
    }
}

export default RacingGame;