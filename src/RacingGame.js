import {Random} from "@woowacourse/mission-utils";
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

    startRace() {
        const rounds = [];

        for (let i = 0; i < this.tryCount; i += 1) {
            this.cars.forEach((car) => {
                const randomNumber = Random.pickNumberInRange(0, 9);
                if (randomNumber >= 4) {
                    car.move(true);
                }
            });

            rounds.push(this.cars.map((car) => ({name: car.name, position: car.position})));
        }

        const winners = this.getWinners();
        return {rounds, winners};
    }

    getWinners() {
        const maxPosition = Math.max(...this.cars.map((car) => car.position));
        const winners = this.cars
            .filter((car) => car.position === maxPosition)
            .map((car) => car.name);

        return winners;
    }
}

export default RacingGame;