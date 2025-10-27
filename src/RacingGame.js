import Car from "./Car.js";

class RacingGame {
    constructor(carNames) {
        this.cars = this.createCars(carNames);
    }

    createCars(carNames) {
        const splitNames = carNames.split(",").map((name) => name.trim());
        const unique = new Set(splitNames);

        if (unique.size !== splitNames.length) {
            throw new Error("[ERROR] 자동차 이름이 중복되었습니다.");
        }

        return splitNames.map((name) => new Car(name));
    }
}

export default RacingGame;