// src/RacingGame.js

import { Random } from "@woowacourse/mission-utils";
import Car from "./Car.js";

class RacingGame {
    constructor() {
        this.cars = [];
        this.attempts = 0;
    }

    // 1, 2번 기능이 들어갈 메서드
    setCars(carNamesInput) {
        const names = carNamesInput.split(',');

        if (names.some(name => name.length === 0)) {
            throw new Error("[ERROR] 자동차 이름은 공백일 수 없습니다.");
        }
        
        // 3번 검증은 Car 생성자에서 처리됨
        this.cars = names.map(name => new Car(name.trim()));
    }

    // 4번 기능이 들어갈 메서드
    setAttempts(attemptsInput) {
        const attempts = parseInt(attemptsInput.trim(), 10);

        // 5번 기능: 유효한 숫자인지 검증
        if (isNaN(attempts)) {
            throw new Error("[ERROR] 시도 횟수는 숫자여야 합니다.");
        }
        if (attempts <= 0) {
            throw new Error("[ERROR] 시도 횟수는 1회 이상이어야 합니다.");
        }

        this.attempts = attempts;
    }

    // 5번 기능이 들어갈 메서드
    startRace() {
        // ...
    }
    
    // 6번 기능이 들어갈 메서드
    getWinners() {
        // ...
    }
}

export default RacingGame;