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

  describe('printRoundResult', () => {
    test(`각 참가자의 이름과 위치를 '-' 문자로 표시해 출력한다.`, () => {
      // given
      const roundSnapShot = [
        { name: 'pobi', position: 1 },
        { name: 'woni', position: 0 },
        { name: 'jun', position: 2 },
      ];

      const expectedLogs = ['pobi : -', 'woni : ', 'jun : --'];

      // when
      OutputView.printRoundResult(roundSnapShot);

      // then
      expect(logSpy).toHaveBeenCalledTimes(expectedLogs.length);
      expect(logSpy.mock.calls.map((call) => call[0])).toEqual(expectedLogs);
    });
  });
});
