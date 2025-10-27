import Car from "./Car.js";

class RacingGame {
    constructor(carNames, tryCount) {
        this.cars = this.createCars(carNames);
        this.tryCount = this.validateTryCount(tryCount);
    }

    createCars(carNames) {
        const splitNames = carNames.split(",").map((name) => name.trim());
        const unique = new Set(splitNames);

        if (unique.size !== splitNames.length) {
            throw new Error("[ERROR] 자동차 이름이 중복되었습니다.");
        }

        return splitNames.map((name) => new Car(name));
    }

    validateTryCount(tryCount) {
        const count = Number(tryCount);

        if (!Number.isInteger(count) || count <= 0) {
            throw new Error("[ERROR] 시도 횟수는 1 이상의 정수여야 합니다.");
        }

        return count;
    }
}

export default RacingGame;