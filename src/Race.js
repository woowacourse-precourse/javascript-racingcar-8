import { MissionUtils } from '@woowacourse/mission-utils';
import Output from './Output.js';

class Race {
  constructor(cars, tryCount) {
    this.tryCount = tryCount;
    this.cars = cars;
  }

  startRace() {
    Output.printStartMessage();

    for (let i = 0; i < this.tryCount; i++) {
      const race = this.runRound();
      Output.printRaceResult(race);
    }

    this.#printWinners();
  }

  runRound() {
    return this.cars.map((car) => {
      const randomNumber = this.#makeRandomNumber();
      car.move(randomNumber);

      return { name: car.name, number: randomNumber };
    });
  }

  #printWinners() {
    const winners = this.getWinners();
    Output.printWinners(winners);
  }

  // 랜덤 번호 생성
  #makeRandomNumber() {
    return MissionUtils.Random.pickNumberInRange(0, 9);
  }

  // 우승자 판별
  getWinners() {
    const max = Math.max(...this.cars.map((car) => car.position));

    return this.cars.filter((car) => car.position === max).map((car) => car.name);
  }
}

export default Race;
