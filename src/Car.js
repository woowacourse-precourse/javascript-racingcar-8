//constructor(#name)으로 이름을 받고 position = 0 으로 초기화
//App에서 car.move로 명령 받으면 Car에서 스스로 랜덤 값 뽑아서 position 증가

import { MissionUtils } from "@woowacourse/mission-utils";

class Car {
    #name;
    #position;

    constructor(name) {
        this.#name = name;
        this.#position = 0;    
    }

    move() {
        const randomNumber = MissionUtils.Random.pickNumberInRange(0,9);
    
        if (randomNumber >= 4) {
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