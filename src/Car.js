import { Random } from '@woowacourse/mission-utils';

class Car {
    // 자동차의 상태를 정리
    // 이름과 위치는 private으로 설정해서 클래스 내부에서만 접근 가능하게 함.
    #name;
    #position;

    /**
     * 새 자동차를 만들 때 호출되는 함수 (생성자)
     * @param {string} name - 자동차의 이름
     */
    constructor(name){
        // 생성자에서 이름과 초기 위치를 설정.
        this.#name = name;
        this.#position = 0; // 모든 차는 0에서 시작
    }

    // 자동차의 "행동"을 정의함 (전진 또는 정지)
    move(){
        // 5-1. 0에서 9 사이의 무작위 숫자를 뽑음.
        const randomNumber = Random.pickNumberInRange(0,9);

        // 5-2. 전진 조건을 상수로 만듦.
        const MOVE_THRESHOLD = 4;

        // 5-3. 무작위 값이 4 이상이면, 위치를 1 증가시킴.
        if (randomNumber >= MOVE_THRESHOLD){
            this.#position += 1;
        }
    }
}

export default Car;