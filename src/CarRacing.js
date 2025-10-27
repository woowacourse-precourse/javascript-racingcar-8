import { Random } from '@woowacourse/mission-utils';

class CarRacing {
  constructor({ inputs, attemps }) {
    this.inputs = inputs;
    this.attemps = attemps;
  }

  getCars() {
    const DELIMETER = ',';
    const result = this.inputs.split(DELIMETER);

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

  getWinner(race) {
    const highScore = race.reduce((acc, r) => (r.score > acc ? r.score : acc), 0);

    return race.filter((r) => r.score === highScore).map((r) => r.name);
  }

  getWinCount(raceWinners) {
    const cars = this.getCars();

    const winCar = cars.reduce((acc, car) => {
      acc[car] = 0;
      return acc;
    }, {});

    return raceWinners.reduce((acc, winners) => {
      winners.forEach((winner) => {
        acc[winner] += 1;
      });

      return acc;
    }, winCar);
  }

  getFinalWinner() {
    const raceWinners = this.races.map((race) => this.getWinner(race));

    const winCount = this.getWinCount(raceWinners);

    const highTimes = Object.values(winCount).reduce((acc, v) => (v > acc ? v : acc), 0);

    return Object.entries(winCount)
      .filter(([_, times]) => times === highTimes)
      .map((([name]) => name));
  }
}

export default CarRacing;
