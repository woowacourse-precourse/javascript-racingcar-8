// src/RacingGame.js

import { Random } from "@woowacourse/mission-utils";
import Car from "./Car.js";

class RacingGame {
    constructor() {
        this.cars = [];
        this.attempts = 0;
    }

    // 1.1, 1.2번 기능이 들어갈 메서드
    setCars(carNamesInput) {
        const names = carNamesInput.split(',');

        if (names.some(name => name.length === 0)) {
            throw new Error("[ERROR] 자동차 이름은 공백일 수 없습니다.");
        }
        
        // 1.3번 검증은 Car 생성자에서 처리됨
        this.cars = names.map(name => new Car(name.trim()));
    }

    // 1.4번 기능이 들어갈 메서드
    setAttempts(attemptsInput) {
        // ...
    }

    // 2.1번 기능이 들어갈 메서드
    startRace() {
        // ...
    }
    
    // 3.1~3.5번 기능이 들어갈 메서드
    getWinners() {
        // ...
    }
}

export default RacingGame;