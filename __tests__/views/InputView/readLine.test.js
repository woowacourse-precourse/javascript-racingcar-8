import { MissionUtils } from '@woowacourse/mission-utils';
import InputView from '../../../src/views/InputView.js';

const mockUserInput = (input) => {
  MissionUtils.Console.readLineAsync = jest.fn();

  MissionUtils.Console.readLineAsync.mockImplementation(() => {
    return Promise.resolve(input);
  });
};

describe('InputView', () => {
  afterEach(() => {
    jest.restoreAllMocks();
  });

  describe('readLine', () => {
    test('사용자로 부터 입력 받은 값을 문자열로 반환한다.', async () => {
      // given
      mockUserInput('pobi,woni,jun');

      // when
      const input = await InputView.readLine('prompt');

      // then
      expect(input).toEqual('pobi,woni,jun');
    });
  });
});
