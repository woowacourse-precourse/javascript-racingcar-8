import { MissionUtils } from '@woowacourse/mission-utils';

const OutputView = {
  printRaceHeader() {
    MissionUtils.Console.print('\n실행 결과');
  },

  /**
   * 라운드별 실행 결과 출력
   * @param {Car[]} cars
   */
  renderRound(cars) {
    cars.forEach((car) => {
      MissionUtils.Console.print(
        `${car.getName()} : ${'-'.repeat(car.getPosition())}`,
      );
    });
    MissionUtils.Console.print('');
  },

  /**
   * 최종 우승자 출력
   * @param {string[]} winners
   */
  printWinners(winners) {
    MissionUtils.Console.print(`최종 우승자 : ${winners.join(', ')}`);
  },
};

export default OutputView;
