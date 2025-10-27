import { MissionUtils } from '@woowacourse/mission-utils';
import InputView from '../src/InputView';

const mockQuestions = (inputs) => {
  MissionUtils.Console.readLineAsync = jest.fn();

  MissionUtils.Console.readLineAsync.mockImplementation(() => {
    const input = inputs.shift();
    return Promise.resolve(input);
  });
};

describe('InputView 테스트', () => {
  test('readCarNames: 올바른 프롬프트 메시지를 출력하고 입력값을 반환한다.', async () => {
    // given
    const inputs = ['pobi,woni,jun'];
    mockQuestions(inputs);

    // when
    const input = await InputView.readCarNames();

    // then
    expect(MissionUtils.Console.readLineAsync).toHaveBeenCalledWith(
      '경주할 자동차 이름을 입력하세요.(이름은 쉼표(,) 기준으로 구분)\n'
    );
    expect(input).toBe('pobi,woni,jun');
  });

  test('readGameRounds: 올바른 프롬프트 메시지를 출력하고 입력값을 반환한다.', async () => {
    // given
    const inputs = ['5'];
    mockQuestions(inputs);

    // when
    const input = await InputView.readGameRounds();

    // then
    expect(MissionUtils.Console.readLineAsync).toHaveBeenCalledWith(
      '시도할 횟수는 몇 회인가요?\n'
    );
    expect(input).toBe('5');
  });
});
