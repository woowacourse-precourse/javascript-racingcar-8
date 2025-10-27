import Car from './Car';

class RacingGame {
  #cars;

  constructor(carNames) {
    this.#cars = carNames.map((carName) => new Car(carName));
  }

  getCars() {
    return this.#cars;
  }

  playRound(goAndStopArray) {
    this.#validateGoAndStopArray(goAndStopArray);

    goAndStopArray.forEach((isValid, index) => {
      this.#cars[index].move(isValid);
    });
  }

  getWinnerArray() {
    // 게임 결과 출력
    const winnerPosition = Math.max(...this.#cars.map((car) => car.getPosition()));
    return this.#cars.filter((car) => car.getPosition() === winnerPosition);
  }

  #validateGoAndStopArray(goAndStopArray) {
    if (this.#cars.length !== goAndStopArray.length) {
      throw new Error('[ERROR] 입력받은 Array의 길이가 자동차의 개수와 다릅니다.');
    }
  }
}

export default RacingGame;
