import { Random } from '@woowacourse/mission-utils';

class CarRacing {
  constructor({ inputs, attemps }) {
    this.inputs = inputs;
    this.attemps = attemps;
  }

  checkValidationCars(cars) {
    cars.forEach((car) => {
      if (car.length > 5) {
        throw '자동차 이름을 5자이하만 가능하다';
      }
    });

    return true;
  }

  getCars() {
    const DELIMETER = ',';
    const result = this.inputs.split(DELIMETER);

    if (!this.checkValidationCars(result)) return;

    return result;
  }

  getRandom() {
    return Random.pickNumberInRange(0, 9);
  }

  getScore(number) {
    const THREDSHOLD = 4;
    const calculatedScore = number - THREDSHOLD + 1;

    return calculatedScore <= 0 ? 0 : calculatedScore;
  }

  getRace() {
    const cars = this.getCars();

    return cars.map((car) => {
      const randomNumber = this.getRandom();
      const score = this.getScore(randomNumber);

      return { name: car, score };
    });
  }

  getRaces() {
    const { attemps } = this;

    const result = Array.from({ length: attemps }).map(() => this.getRace());

    this.races = result;

    return result;
  }

  calculateWinner(race) {
    const highScore = race.reduce((acc, r) => (r.score > acc ? r.score : acc), 0);

    return race.filter((r) => r.score === highScore).map((r) => r.name);
  }

  calculateRaceWinners(races) {
    return races.map((race) => this.calculateWinner(race));
  }

  calculateWinCount(raceWinners) {
    const cars = this.getCars();

    const carCount = cars.reduce((acc, car) => {
      acc[car] = 0;
      return acc;
    }, {});

    return raceWinners.reduce((acc, winners) => {
      winners.forEach((winner) => {
        acc[winner] += 1;
      });

      return acc;
    }, carCount);
  }

  calculateFinalWinner(raceWinners) {
    // { pobi: 2, woni: 1 }
    const winCount = this.calculateWinCount(raceWinners);

    const highTimes = Object.values(winCount).reduce((acc, v) => (v > acc ? v : acc), 0);

    return Object.entries(winCount)
      .filter(([_, times]) => times === highTimes)
      .map((([name]) => name));
  }

  getFinalWinner() {
    // [['pobi', 'woni'], ['pobi']]
    const raceWinners = this.calculateRaceWinners(this.races);

    // ['pobi'] || ['pobi', 'woni']
    const finalWinner = this.calculateFinalWinner(raceWinners);

    return finalWinner;
  }
}

export default CarRacing;
