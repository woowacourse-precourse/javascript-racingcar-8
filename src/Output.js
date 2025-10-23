import { MissionUtils } from '@woowacourse/mission-utils';

const Output = {
  // 레이스 결과 출력
  printRaceResult(races) {
    MissionUtils.Console.print('\n실행 결과');

    races.forEach((race) => {
      const raceResult = Object.entries(race)
        .map(([name, number]) => `${name} : ${'-'.repeat(number)}`)
        .join('\n');

      MissionUtils.Console.print(raceResult + '\n');
    });
  },

  printWinners() {
    // 최종 결과 출력
  },
};

export default Output;
