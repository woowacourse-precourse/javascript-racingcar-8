import Car from "./Car.js";

class RacingGame {
    #cars;
    #maxPosition = 0;

    constructor(carNames) {
        this.#cars = carNames.map((name) => new Car(name));
    }

    playRound() {
        this.#cars.forEach((car) => car.move());
        this.#updateMaxPosition();
    }

    #updateMaxPosition() {
        const POSITIONS = this.#cars.map((car) => car.getPosition());
        this.#maxPosition = Math.max(...POSITIONS, this.#maxPosition);
    }

    getCars() {
        return this.#cars;
    }

    getWinners() {
        const winners = this.#cars.filter(this.#isWinner.bind(this));
        return winners.map((car) => car.getName());
    }

    #isWinner(car) {
        return car.getPosition() === this.#maxPosition;
    }
}

export default RacingGame;