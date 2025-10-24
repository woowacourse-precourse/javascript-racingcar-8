import { MissionUtils } from '@woowacourse/mission-utils';
import Car from '../src/model/car.js';
import OutputView from '../src/view/outputView.js';

const getLogSpy = () => {
  const logSpy = jest.spyOn(MissionUtils.Console, 'print');
  logSpy.mockClear();
  return logSpy;
};

describe('OutputView 클래스 테스트', () => {
  test('실행 결과 헤더를 출력한다', () => {
    const logSpy = getLogSpy();

    OutputView.printResultHeader();

    expect(logSpy).toHaveBeenCalledWith('\n실행 결과');
  });

  test('각 자동차의 이름과 위치를 출력한다', () => {
    const logSpy = getLogSpy();
    const cars = [
      new Car('pobi', 3),
      new Car('woni', 1),
      new Car('jun', 0),
    ];

    OutputView.printRoundResult(cars);

    expect(logSpy).toHaveBeenNthCalledWith(1, 'pobi : ---');
    expect(logSpy).toHaveBeenNthCalledWith(2, 'woni : -');
    expect(logSpy).toHaveBeenNthCalledWith(3, 'jun : ');
  });

  test('우승자를 출력한다', () => {
    const logSpy = getLogSpy();
    const winners = ['pobi', 'jun'];

    OutputView.printWinners(winners);

    expect(logSpy).toHaveBeenCalledWith('최종 우승자 : pobi, jun');
  });

  test('단일 우승자를 출력한다', () => {
    const logSpy = getLogSpy();
    const winners = ['pobi'];

    OutputView.printWinners(winners);

    expect(logSpy).toHaveBeenCalledWith('최종 우승자 : pobi');
  });

  test('에러 메시지를 출력한다', () => {
    const logSpy = getLogSpy();
    const errorMessage = '[ERROR] 테스트 에러';

    OutputView.printError(errorMessage);

    expect(logSpy).toHaveBeenCalledWith('[ERROR] 테스트 에러');
  });

  test('빈 줄을 출력한다', () => {
    const logSpy = getLogSpy();

    OutputView.printNewLine();

    expect(logSpy).toHaveBeenCalledWith('');
  });
});
