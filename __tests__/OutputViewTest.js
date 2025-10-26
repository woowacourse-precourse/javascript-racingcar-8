import { MissionUtils } from '@woowacourse/mission-utils';
import OutputView from '../src/OutputView';

const getLogSpy = () => {
  const logSpy = jest.spyOn(MissionUtils.Console, 'print');
  logSpy.mockClear();
  return logSpy;
};

describe('OutputView 테스트', () => {
  test('printWinner: 단독 우승자일 경우 올바르게 출력한다.', () => {
    // given
    const logSpy = getLogSpy();
    const winners = ['pobi'];

    // when
    OutputView.printWinner(winners);

    // then
    expect(logSpy).toHaveBeenCalledWith('\n최종 우승자 : pobi');
  });

  test('printWinner: 공동 우승자일 경우 쉼표로 구분하여 출력한다.', () => {
    // given
    const logSpy = getLogSpy();
    const winners = ['pobi', 'jun'];

    // when
    OutputView.printWinner(winners);

    // then
    expect(logSpy).toHaveBeenCalledWith('\n최종 우승자 : pobi, jun');
  });

  test('printGameResult: 실행 결과 헤더와 라운드 결과를 순서대로 출력한다.', () => {
    // given
    const logSpy = getLogSpy();
    const roundResult = 'pobi : -\nwoni : --';

    // when
    OutputView.printGameResult(roundResult);

    // then
    const calls = logSpy.mock.calls;
    expect(calls[0][0]).toBe('\n실행 결과');
    expect(calls[1][0]).toBe(roundResult);
    expect(logSpy).toHaveBeenCalledTimes(2);
  });

  test('printError: 전달된 에러 메시지를 그대로 출력한다.', () => {
    // given
    const logSpy = getLogSpy();
    const errorMessage = '[ERROR] 잘못된 입력입니다.';

    // when
    OutputView.printError(errorMessage);

    // then
    expect(logSpy).toHaveBeenCalledWith(errorMessage);
  });
});
