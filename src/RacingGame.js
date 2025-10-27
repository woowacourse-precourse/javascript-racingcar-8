import Car from './Car.js';

class RacingGame{
    /**
    * @type {Car[]} // 이 클래스는 Car 객체 배열을 가짐.
    */
    #cars; // 여러 대의 Car 객체를 배열로 보관

    /**
    * @param {string} carNamesString
    */
    constructor(carNamesString){
    // 1. 입력받은 문자열을 쉼표로 쪼갬
    const names = carNamesString.split(',');

    // 2. 쪼개진 이름 배열을 .map()을 이용해
    //    각각 'new Car(이름)'으로 만들어 새 배열(#cars)에 저장.
    this.#cars = names.map(name => new Car(name.trim()));
}

/**
 * 1라운드 진행.
 * 모든 자동차의 move() 메서드를 한 번씩 호출.
 */
playRound(){
    // #cars 배열을 순회하면서 각 car에게 move() 명령을내림.
    this.#cars.forEach(car => car.move());
}

/**
 * 현재 게임의 상태(모든 차의 이름과 위치)를 반환.
 * @returns {Car[]}
 */
getCars(){
    return this.#cars;
}

/**
 * 최종 우승자 찾기.
 * @returns {string[]} - 우승자 이름의 배열
 */
getWinners(){
    // 1. 현재 가장 멀리 간 위치(최대값)를 찾음.
    const maxPosition = Math.max(
        ...this.#cars.map(car => car.getPosition())
    );

    // 2. #cars 배열에서, 최대 위치(maxPosition)와
    //    자신의 위치(getPosition)가 "같은" 차들만 골라냄.
    const winners = this.#cars
    .filter(car => car.getPosition() === maxPosition);

    // 3. 골라낸 Car 객체 배열을 이름 문자열 배열로 바꿈.
    return winners.map(car => car.getName());
    }
}

export default RacingGame;