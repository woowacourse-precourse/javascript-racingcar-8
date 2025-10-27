import {FORWARD_THRESHOLD} from '../utils/constants.js';

class Car {
    #name;
    #position;

    constructor(name) {
        this.#name = name;
        this.#position = 0;
    }

    move(randomValue) {
        if (randomValue >= FORWARD_THRESHOLD) {
            this.#position += 1;
        }
    }

    getName() {
        return this.#name;
    }

    getPosition() {
        return this.#position;
    }
}

export default Car;