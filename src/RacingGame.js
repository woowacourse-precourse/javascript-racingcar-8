import { Random } from '@woowacourse/mission-utils';
import Car from './Car.js';
import { GAME_RULES } from './Constants';

class RacingGame {
    #cars;

    constructor(carNames) {
        this.#cars = carNames.map(name => new Car(name));
    }
    playRound() {
        this.#cars.forEach(car => {
            const randomNumber = Random.pickNumberInRange(
                GAME_RULES.MIN_RANDOM_NUMBER,
                GAME_RULES.MAX_RANDOM_NUMBER
            );
            car.move(randomNumber);
        });
    }

    getRoundResult() {
        return this.#cars.map(car => ({
            name: car.getName(),
            position: car.getPosition(),
        }));
    }

    getWinners() {
        const maxPosition = Math.max(...this.#cars.map(car => car.getPosition()));

        return this.#cars
            .filter(car => car.getPosition() === maxPosition)
            .map(car => car.getName());
    }
}
export default RacingGame;