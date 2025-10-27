import App from '../src/App.js';
import { MissionUtils } from '@woowacourse/mission-utils';

export const mockQuestions = (inputs) => {
  MissionUtils.Console.readLineAsync = jest.fn();

  MissionUtils.Console.readLineAsync.mockImplementation(() => {
    const input = inputs.shift();
    return Promise.resolve(input);
  });
};

export const mockRandoms = (numbers) => {
  MissionUtils.Random.pickNumberInRange = jest.fn();

  numbers.reduce((acc, number) => {
    return acc.mockReturnValueOnce(number);
  }, MissionUtils.Random.pickNumberInRange);
};

export const getLogSpy = () => {
  const logSpy = jest.spyOn(MissionUtils.Console, 'print');
  logSpy.mockClear();
  return logSpy;
};

describe('자동차 경주', () => {
  test('기능 테스트', async () => {
    // given
    const MOVING_FORWARD = 4;
    const STOP = 3;
    const inputs = ['pobi,woni', '1'];
    const logs = ['pobi : -', 'woni : ', '최종 우승자 : pobi'];
    const logSpy = getLogSpy();

    mockQuestions(inputs);
    mockRandoms([MOVING_FORWARD, STOP]);

    // when
    const app = new App();
    await app.run();

    // then
    logs.forEach((log) => {
      expect(logSpy).toHaveBeenCalledWith(expect.stringContaining(log));
    });
  });

  test('라운드별 결과 출력 테스트', async () => {
    // given
    const inputs = ['pobi,woni', '3'];
    const logs = ['pobi : -', 'woni : ', 'pobi : -', 'woni : -'];
    const logSpy = getLogSpy();

    mockQuestions(inputs);
    mockRandoms([4, 3, 3, 4]);

    // when
    const app = new App();
    await app.run();

    // then
    logs.forEach((log) => {
      expect(logSpy).toHaveBeenCalledWith(log);
    });
  });

  describe('예외 테스트', () => {
    test.each([
      ['자동차 이름이 5글자 이상인 경우', ['pobi,javaji']],
      ['비어있는 자동차 이름이 있는 경우', ['     ']],
      ['시도 횟수에 양의 정수가 아닌 숫자가 입력된 경우', ['pobi,woni', '-1']],
      ['시도 횟수에 양의 정수가 아닌 숫자가 입력된 경우', ['pobi,woni', '0']],
      ['시도 횟수에 양의 정수가 아닌 숫자가 입력된 경우', ['pobi,woni', '1.5']],
      ['시도 횟수에 양의 정수가 아닌 숫자가 입력된 경우', ['pobi,woni', 'a']],
      ['시도 횟수가 너무 큰 경우', ['pobi', '10000001']],
    ])('%s: input(%o)', async (_, inputs) => {
      // given
      mockQuestions(inputs);

      // when
      const app = new App();

      // then
      await expect(app.run()).rejects.toThrow('[ERROR]');
    });
  });
});
