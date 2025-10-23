import App from '../src/App.js';
import { MissionUtils } from '@woowacourse/mission-utils';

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
    await expect(app.run()).rejects.toThrow(
      '이름에 빈 값이 포함될 수 없습니다.',
    );
  });

  test('전부 공백인 경우', async () => {
    const inputs = ['     '];
    mockQuestions(inputs);

    const app = new App();
    await expect(app.run()).rejects.toThrow(
      '이름에 빈 값이 포함될 수 없습니다.',
    );
  });

  test('입력 길이가 500이 넘는 경우', async () => {
    const longName = 'a'.repeat(501);
    const inputs = [longName];
    mockQuestions(inputs);

    const app = new App();
    await expect(app.run()).rejects.toThrow(
      '[ERROR] 입력 길이가 500이 넘을 수 없습니다.',
    );
  });

  test('5자 넘는 경우 (앞뒤 공백 제거 후 검사)', async () => {
    const inputs = ['   pobiiii   '];
    mockQuestions(inputs);

    const app = new App();
    await expect(app.run()).rejects.toThrow(
      '[ERROR] 이름이 5자가 넘을 수 없습니다.',
    );
  });

  test('중복된 이름이 포함된 경우', async () => {
    const inputs = ['pobi,a,pobi'];
    mockQuestions(inputs);

    const app = new App();
    await expect(app.run()).rejects.toThrow(
      '[ERROR] 중복된 이름이 포함되어 있습니다.',
    );
  });
});

describe('시도 횟수 예외 처리', () => {
  test('입력값이 없는 경우', async () => {
    const inputs = ['pobi', ''];
    mockQuestions(inputs);

    const app = new App();
    await expect(app.run()).rejects.toThrow('[ERROR] 입력값이 없습니다');
  });

  test('공백이 포함된 경우', async () => {
    const inputs = ['pobi', '1 0'];
    mockQuestions(inputs);

    const app = new App();
    await expect(app.run()).rejects.toThrow(
      '[ERROR] 공백이 포함될 수 없습니다',
    );
  });

  test('양의 정수가 아닌 경우(0, 음수, 소수)', async () => {
    const cases = ['0', '-1', '1.5'];
    for (const attempt of cases) {
      const inputs = ['pobi', attempt];
      mockQuestions(inputs);

      const app = new App();
      await expect(app.run()).rejects.toThrow('[ERROR] 유효하지 않은 값입니다');
    }
  });

  test('숫자가 1000을 넘는 경우', async () => {
    const inputs = ['pobi', '1001'];
    mockQuestions(inputs);

    const app = new App();
    await expect(app.run()).rejects.toThrow(
      '[ERROR] 횟수가 1000을 넘을 수 없습니다',
    );
  });
});
