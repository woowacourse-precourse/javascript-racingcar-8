import App from '../src/App.js';
import RacingGame from '../src/model/RacingGame.js';
import { mockQuestions, mockRandoms } from './ApplicationTest.js';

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
});
