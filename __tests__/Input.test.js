import { MissionUtils } from '@woowacourse/mission-utils';
import { INPUT_MESSAGES } from '../src/constants/gameConstants.js';
import InputView from '../src/view/inputView.js';

const mockQuestions = (inputs) => {
  MissionUtils.Console.readLineAsync = jest.fn();
  MissionUtils.Console.readLineAsync.mockImplementation(() => {
    const input = inputs.shift();
    return Promise.resolve(input);
  });
};

describe('InputView 클래스 테스트', () => {
  test('자동차 이름을 입력받는다', async () => {
    const input = 'pobi,woni,jun';
    mockQuestions([input]);

    const result = await InputView.readCarNames();

    expect(result).toBe('pobi,woni,jun');
    expect(MissionUtils.Console.readLineAsync)
        .toHaveBeenCalledWith(INPUT_MESSAGES.CAR_NAMES);
  });

  test('시도 횟수를 입력받는다', async () => {
    const input = '5';
    mockQuestions([input]);

    const result = await InputView.readAttemptCount();

    expect(result).toBe('5');
    expect(MissionUtils.Console.readLineAsync)
        .toHaveBeenCalledWith(INPUT_MESSAGES.ATTEMPT_COUNT);
  });
});
