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
        for (let i = 0; i < this.attempts; i++) {
            this.playRound();
            this.printRoundResult();
        }
    }
    // 라운드 처리 로직 분리 (인덴트 깊이 2를 넘지 않도록)
    playRound() {
        this.cars.forEach(car => car.move());
    }

    // 10, 11번 기능 구현: 라운드별 결과 출력
    printRoundResult() {
        this.cars.forEach(car => {
            // car.getDisplay()는 Car.js에 구현되어 있습니다.
            Console.print(car.getDisplay());
        });
        Console.print(""); // 11번: 차수별 실행 사이에 빈 줄 출력
    }
    
    // 12번 ~ 15번 기능 구현: 우승자 결정 및 반환
    getWinners() {
        // 12. 경주 게임 완료 후 가장 많이 전진한 거리를 계산한다.
        const maxPosition = this.cars.reduce((max, car) => {
            // car.position은 Car 클래스에 저장된 전진 거리
            return Math.max(max, car.position);
        }, 0); // 초기 최대 거리는 0

        // 13. 최대 전진 거리를 가진 자동차들을 우승자로 선정한다.
        const winners = this.cars.filter(car => car.position === maxPosition);

        // 14. 15. 우승자 이름만 추출 (한 명이든 여러 명이든 쉼표로 구분할 이름 리스트 준비)
        return winners.map(car => car.name); 
    }
}

export default RacingGame;