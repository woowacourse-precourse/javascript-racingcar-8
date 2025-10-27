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
        this.#name = name;
        this.#position = 0;
    }

    // 자동차의 "행동"을 정의함 (전진 또는 정지)
    move(){
        const randomNumber = Random.pickNumberInRange(0,9);

        const MOVE_THRESHOLD = 4;

        if (randomNumber >= MOVE_THRESHOLD){
            this.#position += 1;
        }
    }
    /**
     * 현재 자동차의 위치(#position)를 반환.
     * @returns {number} - 자동차의 현재 위치
     */
    getPosition(){
        return this.#position;
    }

    /**
     * 현재 자동차의 이름(#name)을 반환.
     * @returns {string} - 자동차의 이름
     */
    getName(){
        return this.#name;
    }
}

export default Car;