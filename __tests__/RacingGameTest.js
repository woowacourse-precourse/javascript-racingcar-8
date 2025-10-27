import App from '../src/App.js';
import Car from '../src/model/Car.js';
import RacingGame from '../src/model/RacingGame.js';
import { mockQuestions, mockRandoms } from './ApplicationTest.js';

function mockMovable(inputs) {
  RacingGame.isMovable = jest.fn();

  inputs.reduce((acc, cur) => {
    return acc.mockReturnValueOnce(cur);
  }, RacingGame.isMovable);
}

describe('RacingGame 테스트', () => {
  test('우승자 산출', async () => {
    // given
    const gameSpy = jest.spyOn(RacingGame.prototype, 'getWinners');
    const inputs = ['pobi,woni,jun', '1'];
    const random = [4, 3, 4];

    mockQuestions(inputs);
    mockRandoms(random);

    // when
    const app = new App();
    await app.run();

    // then
    const expected = ['pobi', 'jun'];
    const results = gameSpy.mock.results[0].value;
    expect(results.map((car) => car.name)).toEqual(expected);
  });

  test('전진 조건에 충족할 때만 전진', () => {
    // given
    const cars = ['pobi', 'woni'].map((name) => new Car(name));
    const rounds = 1;
    mockMovable([true, false]);

    // when
    const game = new RacingGame(cars, rounds);
    game.runRound();

    //then
    const moveCounts = [1, 0];
    expect(cars.map((car) => car.moveCount)).toEqual(moveCounts);
  });
});
