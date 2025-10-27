import {MissionUtils} from '@woowacourse/mission-utils';
import Car from './Car.js';
import {RANDOM_MIN, RANDOM_MAX} from '../utils/constants.js';

class RacingGame {
    #cars;

    constructor(carNames) {
        this.#cars = carNames.map((name) => new Car(name));
    }

    playRound() {
        this.#cars.forEach((car) => {
            const randomValue = MissionUtils.Random.pickNumberInRange(RANDOM_MIN, RANDOM_MAX);
            car.move(randomValue);
        });
    }

    getWinners() {
        const maxPosition = Math.max(...this.#cars.map((car) => car.getPosition()));
        return this.#cars
            .filter((car) => car.getPosition() === maxPosition)
            .map((car) => car.getName());
    }

    getCars() {
        return this.#cars;
    }
}

export default RacingGame;