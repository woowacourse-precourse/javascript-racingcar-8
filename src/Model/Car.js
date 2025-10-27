import { MissionUtils } from "@woowacourse/mission-utils";

class Car {
    #name;
    #position;

    constructor(name) {
        this.#name = name;
        this.#position = 0;
    }

    move() {
        const FORWARD_CONDITION = 4;
        const RANDOM_NUMBER = MissionUtils.Random.pickNumberInRange(0, 9);
        if (RANDOM_NUMBER >= FORWARD_CONDITION) {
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