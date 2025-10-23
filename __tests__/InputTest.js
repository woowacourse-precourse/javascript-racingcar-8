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
      { input: 'pobi,woni', expected: ['pobi', 'woni'], desc: '쉼표로 구분된 두 개의 이름' },
      { input: 'pobi,woni,jun', expected: ['pobi', 'woni', 'jun'], desc: '세 개의 이름 입력' },
      { input: 'pobi , woni', expected: ['pobi', 'woni'], desc: '쉼표 양옆에 공백이 포함된 경우' },
      { input: 'pobi,woni,pobi', expected: ['pobi', 'woni'], desc: '중복 이름 제거' },
      { input: '가,나,다', expected: ['가', '나', '다'], desc: '자동차 이름이 한글인 경우' },
    ])('$desc : "$input" -> $expected', async ({ input, expected }) => {
      mockQuestions([input]);
      const names = await Input.readCarNames();
      expect(names).toEqual(expected);
    });
  });

  describe('자동차 이름 입력 예외 테스트', () => {
    test.each([
      { input: 'pobi', msg: '[ERROR]', desc: '자동차 이름이 2개 미만인 경우' },
      { input: 'pobi,javaji', msg: '[ERROR]', desc: '자동차 이름이 5자를 초과한 경우' },
      { input: 'pobi,,woni', msg: '[ERROR]', desc: '쉼표가 연속된 경우 (빈 이름 존재)' },
      { input: ',pobi,woni', msg: '[ERROR]', desc: '첫 번째 값이 비어 있는 경우' },
      { input: 'pobi,woni,', msg: '[ERROR]', desc: '마지막 값이 비어 있는 경우' },
      { input: 'pobi,pobi,', msg: '[ERROR]', desc: '중복된 이름이 포함된 경우' },
      { input: '  ', msg: '[ERROR]', desc: '공백만 입력된 경우' },
    ])('$desc : "$input"', async ({ input, msg }) => {
      mockQuestions([input]);
      await expect(Input.readCarNames()).rejects.toThrow(msg);
    });
  });

  test('시도 횟수는 1 이상의 정수이어야 한다.', async () => {
    const input = [1];
    mockQuestions(input);

    const tryCount = await Input.readTryCount();

    expect(tryCount).toEqual(1);
  });

  describe('시도 횟수 입력 예외 테스트', () => {
    const testCase = [
      { input: -2, message: '[ERROR]', description: '음수 입력' },
      { input: 'car', message: '[ERROR]', description: '숫자가 아닌 문자열 입력' },
      { input: 0, message: '[ERROR]', description: '0 입력 (1 이상이어야 함)' },
      { input: 1.3, message: '[ERROR]', description: '소수 입력 (정수가 아님)' },
    ];

    test.each(testCase)('$description : $input', async ({ input, message }) => {
      mockQuestions([input]);
      await expect(Input.readTryCount()).rejects.toThrow(message);
    });
  });
});
