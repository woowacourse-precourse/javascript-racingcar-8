import { MissionUtils } from '@woowacourse/mission-utils';

const Output = {
  // 레이스 결과 출력
  printRaceResult(races) {
    const raceResult = races.map(({ name, number }) => `${name} : ${'-'.repeat(number)}`).join('\n');

    MissionUtils.Console.print(raceResult + '\n');
  },

  printWinners(winners) {
    // 최종 결과 출력
    MissionUtils.Console.print(`최종 우승자 : ${winners.join(', ')}`);
  },

  printStartMessage() {
    MissionUtils.Console.print('\n실행 결과');
  },
};

export default Output;
