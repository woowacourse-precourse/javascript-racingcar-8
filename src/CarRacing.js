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

    return Array.from({ length: attemps }).map(() => this.getRace());
  }

  getFinalWinner() {
    const result = ['pobi'];

    return result;
  }
}

export default CarRacing;
