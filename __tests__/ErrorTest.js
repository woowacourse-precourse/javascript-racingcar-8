import { Console } from '@woowacourse/mission-utils';

import App from '../src/App.js';

const mockQuestions = (inputs) => {
  Console.readLineAsync = jest.fn();

  Console.readLineAsync.mockImplementation(() => {
    const input = inputs.shift();
    return Promise.resolve(input);
  });
};

describe('에러 예외처리 테스트', () => {
  test('자동차 이름이 빈 문자열(입력 X)인 경우, 에러를 발생시킨다.', async () => {
    const inputs = ['pobi,,woni'];
    mockQuestions(inputs);

    const app = new App();

    await expect(app.run()).rejects.toThrow(
      '[ERROR] 자동차 이름은 1자 이상, 5자 이하여야 합니다.',
    );
  });
  test('자동차 이름이 5자 초과인 경우, 에러를 발생시킨다.', async () => {
    const inputs = ['pobi,woni,javaji'];
    mockQuestions(inputs);

    const app = new App();

    await expect(app.run()).rejects.toThrow(
      '[ERROR] 자동차 이름은 1자 이상, 5자 이하여야 합니다.',
    );
  });
  test('자동차 이름이 중복되는 경우, 에러를 발생시킨다.', async () => {
    const inputs = ['pobi,woni,pobi'];
    mockQuestions(inputs);

    const app = new App();

    await expect(app.run()).rejects.toThrow(
      '[ERROR] 자동차 이름은 중복될 수 없습니다.',
    );
  });

  test('시도 횟수가 숫자가 아닌 경우, 에러를 발생시킨다.', async () => {
    const inputs = ['pobi,woni', 'a'];
    mockQuestions(inputs);

    const app = new App();

    await expect(app.run()).rejects.toThrow(
      '[ERROR] 시도할 횟수는 숫자여야 합니다.',
    );
  });
  test('시도 횟수가 0 이하인 경우, 에러를 발생시킨다.', async () => {
    const inputs = ['pobi,woni', '0'];
    mockQuestions(inputs);

    const app = new App();

    await expect(app.run()).rejects.toThrow(
      '[ERROR] 시도할 횟수는 1 이상이여야 합니다.',
    );
  });
});
