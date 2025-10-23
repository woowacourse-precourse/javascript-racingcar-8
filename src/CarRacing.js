import { MissionUtils } from '@woowacourse/mission-utils';
import Output from './IO/Output.js';
import { MESSAGES } from './constants/messages.js';

const MOVING_THRESHOLD = 4;
const RANDOM_MIN = 0;
const RANDOM_MAX = 9;

class CarRacing {
  constructor() {
    this.output = new Output();
  }

  runRace(tryCount, carNames) {
    const carsStatus = new Array(carNames.length).fill(0);

    for (let round = 0; round < tryCount; round++) {
      const randomNums = carNames.map(() =>
        MissionUtils.Random.pickNumberInRange(RANDOM_MIN, RANDOM_MAX),
      );

      this.updateCarStatus(randomNums, carsStatus);
      this.printRaceStatus(carNames, carsStatus);
    }
    this.printWinners(carNames, carsStatus);

    return carsStatus;
  }

  updateCarStatus(randomNums, carsStatus) {
    randomNums.forEach((num, idx) => {
      if (num >= MOVING_THRESHOLD) carsStatus[idx] += 1;
    });
  }

  printRaceStatus(carNames, carsStatus) {
    carNames.forEach((name, idx) => {
      const progress = '-'.repeat(carsStatus[idx]);
      this.output.printMessage(`${name} : ${progress}`);
    });
    this.output.printMessage('');
  }

  printWinners(carNames, carsStatus) {
    const maxNum = Math.max(...carsStatus);
    const winners = carNames.filter((_, idx) => carsStatus[idx] === maxNum);
    const winnersStr = winners.join(', ');
    this.output.printMessage(MESSAGES.WINNER + ` ${winnersStr}`);
  }
}

export default CarRacing;
