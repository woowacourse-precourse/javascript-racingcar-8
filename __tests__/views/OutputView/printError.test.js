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

  describe('printError', () => {
    test(`[ERROR]로 시작하는 에러 메시지를 출력한다.`, () => {
      // given
      const errorMessage = '[ERROR] 에러 발생';
      // when
      OutputView.printError(errorMessage);

      // then
      expect(logSpy).toHaveBeenCalledTimes(1);
      expect(logSpy).toHaveBeenCalledWith(
        expect.stringMatching(/^\[ERROR\].*에러 발생/)
      );
    });
  });
});
