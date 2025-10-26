import { MissionUtils } from '@woowacourse/mission-utils';

import determineWinners from './utils/determineWinners.js';

function playGame(cars, parsedAttemptsInput) {
  MissionUtils.Console.print('\n실행 결과');

  for (let i = 0; i < parsedAttemptsInput; i++) {
    for (const car of cars) {
      car.playOneRound();
      car.printAdvances();
    }
    MissionUtils.Console.print('');
  }

  const winners = determineWinners(cars);
  MissionUtils.Console.print(`최종 우승자 : ${winners.join(',')}`);
}

export default playGame;
