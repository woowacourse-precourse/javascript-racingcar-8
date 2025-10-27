import { Console } from '@woowacourse/mission-utils';
import RacingView from '../src/view/RacingView';
import { getLogSpy } from './ApplicationTest.js';

describe('RacingViewTest', () => {
  Console.readLineAsync = jest.fn();
  it('자동차 이름 입력', () => {
    // given
    const input = 'pobi,woni,jun';
    const expected = 'pobi,woni,jun';
    Console.readLineAsync.mockReturnValueOnce(input);

    // when
    const carNames = RacingView.readCarNames();

    // then
    expect(carNames).resolves.toBe(expected);
  });

  it('시도 횟수 입력', () => {
    // given
    const input = '10';
    const expected = '10';
    Console.readLineAsync.mockReturnValueOnce(input);

    // when
    const carNames = RacingView.readCarNames();

    // then
    expect(carNames).resolves.toBe(expected);
  });

  it('우승자 출력', () => {
    // given
    const winners = ['pobi', 'woni'];
    const logSpy = getLogSpy();

    // when
    RacingView.printWinners(winners);

    // then
    winners.forEach((winner) => {
      expect(logSpy).toHaveBeenCalledWith(expect.stringContaining(winner));
    });
  });
});
