import { MissionUtils } from '@woowacourse/mission-utils';
import OutputView from '../../../src/views/OutputView';

describe('OutputView', () => {
  let logSpy;

  beforeEach(() => {
    logSpy = jest.spyOn(MissionUtils.Console, 'print');
  });

  afterEach(() => {
    jest.clearAllMocks(); // 호출 기록 초기화
    jest.restoreAllMocks(); // 원래 메서드로 복구
  });

  describe('printWinners', () => {
    test.each([
      { label: 1, winners: ['pobi'], expectedLog: '최종 우승자 : pobi' },
      {
        label: 2,
        winners: ['pobi', 'woni'],
        expectedLog: '최종 우승자 : pobi, woni',
      },
      {
        label: 3,
        winners: ['pobi', 'woni', 'jun'],
        expectedLog: '최종 우승자 : pobi, woni, jun',
      },
    ])(
      '우승자가 한 명인 경우 최종 우승자 목록을 출력한다.',
      ({ winners, expectedLog }) => {
        // given
        // when
        OutputView.printWinners(winners);

        // then
        expect(logSpy).toHaveBeenCalledTimes(1);
        expect(logSpy).toHaveBeenCalledWith(
          expect.stringContaining(expectedLog)
        );
      }
    );
  });
});
