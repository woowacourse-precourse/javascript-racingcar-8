import { Console } from '@woowacourse/mission-utils';
import RacingView from '../src/view/RacingView';

describe('RacingViewTest', () => {
  Console.readLineAsync = jest.fn();
  it('자동차 이름 입력', () => {
    const input = 'pobi,woni,jun';
    const expected = 'pobi,woni,jun';
    Console.readLineAsync.mockReturnValueOnce(input);

    const carNames = RacingView.readCarNames();

    expect(carNames).resolves.toBe(expected);
  });

  it('시도 횟수 입력', () => {
    const input = '10';
    const expected = '10';
    Console.readLineAsync.mockReturnValueOnce(input);

    const carNames = RacingView.readCarNames();

    expect(carNames).resolves.toBe(expected);
  });
});
