import { Console } from '@woowacourse/mission-utils';

const OutputView = {
  /**
   * "실행 결과" 헤더를 출력합니다.
   */
  printRaceResultHeader() {
    Console.print('\n실행 결과');
  },
  /**
   * 한 라운드의 레이스 결과를 출력합니다.
   * @param {object[]} cars - 자동차 객체 배열
   */
  printRoundResult(cars) {
    cars.forEach((car) => {
      const result = `${car.name}: ${'-'.repeat(car.move)}`;
      Console.print(result);
    });
    // 라운드 구분 빈 줄
    Console.print('');
  },
};

export default OutputView;
