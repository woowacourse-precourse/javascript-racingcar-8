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

  describe('printExecutionHeader', () => {
    test('"실행 결과" 헤더를 출력한다.', () => {
      // given
      const result = '실행 결과';

      // when
      OutputView.printExecutionHeader();

      // then
      expect(logSpy).toHaveBeenCalledWith(expect.stringContaining(result));
    });
  });
});
