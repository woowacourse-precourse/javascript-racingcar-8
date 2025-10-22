import Input from '../src/Input.js';
import { MissionUtils } from '@woowacourse/mission-utils';

const mockQuestions = (inputs) => {
  MissionUtils.Console.readLineAsync = jest.fn();

  MissionUtils.Console.readLineAsync.mockImplementation(() => {
    const input = inputs.shift();
    return Promise.resolve(input);
  });
};

describe('입력값 받기 Input 테스트', () => {
  test('자동차 이름은 쉼표(,)로 구분해서 입력해야 한다.', async () => {
    const inputs = ['pobi,woni'];
    mockQuestions(inputs);

    const names = await Input.readCarNames();

    expect(names).toEqual(['pobi', 'woni']);
  });

  describe('자동차 이름 정상 입력 테스트', () => {
    test.each([
      ['pobi,woni', ['pobi', 'woni']],
      ['pobi,woni,jun', ['pobi', 'woni', 'jun']],
      ['pobi , woni', ['pobi', 'woni']],
      ['pobi,woni,jun', ['pobi', 'woni', 'jun']],
      ['pobi,woni,pobi', ['pobi', 'woni']],
    ])('입력 "%s" -> %j', async (inputs, expected) => {
      mockQuestions([inputs]);
      const names = await Input.readCarNames();
      expect(names).toEqual(expected);
    });
  });

  describe('자동차 이름 입력 예외 테스트', () => {
    test.each([
      ['pobi', '[ERROR]'],
      ['pobi,javaji', '[ERROR]'],
      ['pobi,,woni', '[ERROR]'],
      [',pobi,woni', '[ERROR]'],
      ['pobi,woni,', '[ERROR]'],
      ['pobi,pobi,', '[ERROR]'],
      ['  ', '[ERROR]'],
    ])('입력 "%s" -> 예외 발생', async (inputs, errorMessage) => {
      mockQuestions([inputs]);
      await expect(Input.readCarNames()).rejects.toThrow(errorMessage);
    });
  });

  test('시도 횟수는 1 이상의 정수이어야 한다.', async () => {
    const input = [1];
    mockQuestions(input);

    const tryCount = await Input.readTryCount();

    expect(tryCount).toEqual(1);
  });

  describe('시도 횟수 입력 예외 테스트', () => {
    test.each([
      [-2, '[ERROR]'],
      ['car', '[ERROR]'],
      [0, '[ERROR]'],
      [1.3, '[ERROR]'],
    ])('입력 "%s" -> 예외 발생', async (input, errorMessage) => {
      mockQuestions([input]);
      await expect(Input.readTryCount()).rejects.toThrow(errorMessage);
    });
  });
});
