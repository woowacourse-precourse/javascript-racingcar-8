import { MissionUtils } from '@woowacourse/mission-utils';
import RacingGame from '../src/RacingGame.js';
import Car from '../src/Car.js';

const mockRandoms = (numbers) => {
  MissionUtils.Random.pickNumberInRange = jest.fn();
  numbers.reduce((acc, number) => {
    return acc.mockReturnValueOnce(number);
  }, MissionUtils.Random.pickNumberInRange);
};

describe('RacingGame 테스트', () => {
  test('생성자: carNames 배열로 Car 인스턴스 배열을 생성한다.', () => {
    // given
    const carNames = ['pobi', 'woni'];
    // when
    const game = new RacingGame(carNames);
    // then
    expect(game.cars).toHaveLength(2);
    expect(game.cars[0]).toBeInstanceOf(Car);
    expect(game.cars[0].name).toBe('pobi');
  });

  test('runRound: 모든 자동차의 move 메서드를 호출하고 라운드 결과를 반환한다.', () => {
    // given
    const carNames = ['pobi', 'woni'];
    const game = new RacingGame(carNames);
    // pobi 전진(4), woni 정지(3)
    mockRandoms([4, 3]);

    // when
    game.runRound();
    const resultString = game.getRoundResult();

    // then
    expect(game.cars[0].position).toBe(1);
    expect(game.cars[1].position).toBe(0);
    expect(resultString).toBe('pobi : -\nwoni : ');
  });

  test('getWinners: 가장 많이 전진한 우승자를 반환한다 (단독 우승).', () => {
    // given
    const carNames = ['pobi', 'woni', 'jun'];
    const game = new RacingGame(carNames);
    // pobi: 1, woni: 2, jun: 1
    game.cars[0].position = 1;
    game.cars[1].position = 2;
    game.cars[2].position = 1;

    // when
    const winners = game.getWinners();

    // then
    expect(winners).toEqual(['woni']);
  });

  test('getWinners: 가장 많이 전진한 우승자를 반환한다 (공동 우승).', () => {
    // given
    const carNames = ['pobi', 'woni', 'jun'];
    const game = new RacingGame(carNames);
    // pobi: 2, woni: 1, jun: 2
    game.cars[0].position = 2;
    game.cars[1].position = 1;
    game.cars[2].position = 2;

    // when
    const winners = game.getWinners();

    // then
    expect(winners).toEqual(['pobi', 'jun']);
  });
});
