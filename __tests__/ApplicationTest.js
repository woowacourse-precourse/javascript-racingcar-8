import { MissionUtils } from '@woowacourse/mission-utils';
import App from '../src/App.js';
import TEST_CONFIG from '../src/constants/testConfig.js';
import ERROR_MESSAGES from '../src/constants/errorMessages.js';

const mockQuestions = (inputs) => {
  MissionUtils.Console.readLineAsync = jest.fn();

  MissionUtils.Console.readLineAsync.mockImplementation(() => {
    const input = inputs.shift();
    return Promise.resolve(input);
  });
};

const mockRandoms = (numbers) => {
  MissionUtils.Random.pickNumberInRange = jest.fn();

  numbers.reduce((acc, number) => {
    return acc.mockReturnValueOnce(number);
  }, MissionUtils.Random.pickNumberInRange);
};

const getLogSpy = () => {
  const logSpy = jest.spyOn(MissionUtils.Console, 'print');
  logSpy.mockClear();
  return logSpy;
};

describe('자동차 경주 통합 테스트', () => {
  test('우승자가 한 명인 경우 단독 우승자를 출력한다', async () => {
    // given
    const inputs = ['pobi,woni', '1'];
    const logs = ['pobi : -', 'woni : ', '최종 우승자 : pobi'];
    const logSpy = getLogSpy();
    mockQuestions(inputs);
    mockRandoms([TEST_CONFIG.MOVING_FORWARD, TEST_CONFIG.STOP]);

    // when
    const app = new App();
    await app.run();

    // then
    logs.forEach((log) => {
      expect(logSpy).toHaveBeenCalledWith(expect.stringContaining(log));
    });
  });

  test('우승자가 여러 명인 경우 모든 우승자를 출력한다', async () => {
    // given
    const inputs = ['pobi,woni,jun', '2'];
    const logs = ['pobi : --', 'woni : --', 'jun : -', '최종 우승자 : pobi, woni'];
    const logSpy = getLogSpy();
    mockQuestions(inputs);
    mockRandoms([
      TEST_CONFIG.MOVING_FORWARD,
      TEST_CONFIG.MOVING_FORWARD,
      TEST_CONFIG.MOVING_FORWARD,
      TEST_CONFIG.MOVING_FORWARD,
      TEST_CONFIG.MOVING_FORWARD,
      TEST_CONFIG.STOP,
    ]);

    // when
    const app = new App();
    await app.run();

    // then
    logs.forEach((log) => {
      expect(logSpy).toHaveBeenCalledWith(expect.stringContaining(log));
    });
  });

  test('자동차 이름 앞뒤의 공백을 제거하고 경주를 진행한다', async () => {
    // given
    const inputs = [' pobi , woni ', '1'];
    const logs = ['pobi : -', 'woni : -'];
    const logSpy = getLogSpy();
    mockQuestions(inputs);
    mockRandoms([TEST_CONFIG.MOVING_FORWARD, TEST_CONFIG.MOVING_FORWARD]);

    // when
    const app = new App();
    await app.run();

    // then
    logs.forEach((log) => {
      expect(logSpy).toHaveBeenCalledWith(expect.stringContaining(log));
    });
  });

  test('자동차 이름이 5자를 초과하면 예외가 발생한다', async () => {
    // given
    const inputs = ['pobi,javaji', '1'];
    mockQuestions(inputs);
    const app = new App();

    // when & then
    await expect(app.run()).rejects.toThrow(ERROR_MESSAGES.NAME_TOO_LONG);
  });

  test('중복된 자동차 이름이 있으면 예외가 발생한다', async () => {
    // given
    const inputs = ['pobi,woni,pobi', '1'];
    mockQuestions(inputs);
    const app = new App();

    // when & then
    await expect(app.run()).rejects.toThrow(ERROR_MESSAGES.NAME_DUPLICATED);
  });

  test('자동차 이름에 빈 값이 있으면 예외가 발생한다', async () => {
    // given
    const inputs = ['pobi,,woni', '1'];
    mockQuestions(inputs);
    const app = new App();

    // when & then
    await expect(app.run()).rejects.toThrow(ERROR_MESSAGES.NAME_LIST_FORMAT_INVALID);
  });

  test('시도 횟수가 숫자가 아닌 문자열이면 예외가 발생한다', async () => {
    // given
    const inputs = ['pobi,woni', 'abc'];
    mockQuestions(inputs);
    const app = new App();

    // when & then
    await expect(app.run()).rejects.toThrow(ERROR_MESSAGES.ATTEMPT_COUNT_NON_NUMERIC);
  });

  test('시도 횟수가 0이하면 예외가 발생한다', async () => {
    // given
    const inputs = ['pobi,woni', '0'];
    mockQuestions(inputs);
    const app = new App();

    // when & then
    await expect(app.run()).rejects.toThrow(ERROR_MESSAGES.ATTEMPT_COUNT_NOT_POSITIVE);
  });
});
