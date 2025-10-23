import { MissionUtils } from '@woowacourse/mission-utils';

const Output = {
  printRaceResult(races) {
    const raceResult = races.map(({ name, number }) => `${name} : ${'-'.repeat(number)}`).join('\n');

    MissionUtils.Console.print(raceResult + '\n');
  },

  printWinners(winners) {
    MissionUtils.Console.print(`최종 우승자 : ${winners.join(', ')}`);
  },

  printStartMessage() {
    MissionUtils.Console.print('\n실행 결과');
  },
};

export default Output;
