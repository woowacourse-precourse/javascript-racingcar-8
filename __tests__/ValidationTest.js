import App from '../src/App.js';
import { MissionUtils } from '@woowacourse/mission-utils';
import { ERROR_MESSAGES } from '../src/constants/messages.js';

const mockQuestions = (inputs) => {
  MissionUtils.Console.readLineAsync = jest.fn();
  MissionUtils.Console.readLineAsync.mockImplementation(() => {
    const input = inputs.shift();
    return Promise.resolve(input);
  });
};

describe('자동차 이름 예외 처리', () => {
  test('입력값이 없는 경우', async () => {
    const inputs = [''];
    mockQuestions(inputs);

    const app = new App();
    await expect(app.run()).rejects.toThrow(ERROR_MESSAGES.EMPTY_NAME);
  });

  test('전부 공백인 경우', async () => {
    const inputs = ['     '];
    mockQuestions(inputs);

    const app = new App();
    await expect(app.run()).rejects.toThrow(ERROR_MESSAGES.EMPTY_NAME);
  });

  test('입력 길이가 500이 넘는 경우', async () => {
    const longName = 'a'.repeat(501);
    const inputs = [longName];
    mockQuestions(inputs);

    const app = new App();
    await expect(app.run()).rejects.toThrow(ERROR_MESSAGES.LONG_INPUT);
  });

  test('5자 넘는 경우 (앞뒤 공백 제거 후 검사)', async () => {
    const inputs = ['   pobiiii   '];
    mockQuestions(inputs);

    const app = new App();
    await expect(app.run()).rejects.toThrow(ERROR_MESSAGES.NAME_TOO_LONG);
  });

  test('중복된 이름이 포함된 경우', async () => {
    const inputs = ['pobi,a,pobi'];
    mockQuestions(inputs);

    const app = new App();
    await expect(app.run()).rejects.toThrow(ERROR_MESSAGES.DUPLICATE_NAME);
  });
});

describe('시도 횟수 예외 처리', () => {
  test('입력값이 없는 경우', async () => {
    const inputs = ['pobi', ''];
    mockQuestions(inputs);

    const app = new App();
    await expect(app.run()).rejects.toThrow(ERROR_MESSAGES.NO_TRY_COUNT);
  });

  test('공백이 포함된 경우', async () => {
    const inputs = ['pobi', '1 0'];
    mockQuestions(inputs);

    const app = new App();
    await expect(app.run()).rejects.toThrow(ERROR_MESSAGES.CONTAINS_SPACE);
  });

  test('양의 정수가 아닌 경우(음수)', async () => {
    const cases = ['pobi', '-1'];
    for (const attempt of cases) {
      const inputs = ['pobi', attempt];
      mockQuestions(inputs);

      const app = new App();
      await expect(app.run()).rejects.toThrow(ERROR_MESSAGES.INVALID_NUMBER);
    }
  });

  test('양의 정수가 아닌 경우(0)', async () => {
    const cases = ['pobi', '0'];
    for (const attempt of cases) {
      const inputs = ['pobi', attempt];
      mockQuestions(inputs);

      const app = new App();
      await expect(app.run()).rejects.toThrow(ERROR_MESSAGES.INVALID_NUMBER);
    }
  });

  test('양의 정수가 아닌 경우(소수)', async () => {
    const cases = ['pobi', '1.5'];
    for (const attempt of cases) {
      const inputs = ['pobi', attempt];
      mockQuestions(inputs);

      const app = new App();
      await expect(app.run()).rejects.toThrow(ERROR_MESSAGES.INVALID_NUMBER);
    }
  });

  test('숫자가 1000을 넘는 경우', async () => {
    const inputs = ['pobi', '1001'];
    mockQuestions(inputs);

    const app = new App();
    await expect(app.run()).rejects.toThrow(ERROR_MESSAGES.NUMBER_TOO_HIGH);
  });
});
