import RaceEngine from '../../../src/services/RaceEngine.js';
import Car from '../../../src/models/Car.js';

describe('RaceEngine', () => {
  let raceEngine;

  beforeEach(() => {
    raceEngine = new RaceEngine();
  });

  afterEach(() => {
    jest.clearAllMocks();
    jest.restoreAllMocks();
  });

  describe('findWinners', () => {
    test.each([
      {
        n: 1,
        cars: [new Car('pobi', 1), new Car('woni', 2), new Car('jun', 3)],
        expected: ['jun'],
      },
      {
        n: 2,
        cars: [new Car('pobi', 1), new Car('woni', 3), new Car('jun', 3)],
        expected: ['woni', 'jun'],
      },
      {
        n: 3,
        cars: [new Car('pobi', 3), new Car('woni', 3), new Car('jun', 3)],
        expected: ['pobi', 'woni', 'jun'],
      },
    ])(
      '우승자가 $n명인 경우 최종 우승자를 배열로 반환한다.',
      ({ cars, expected }) => {
        // given
        // when
        const winners = raceEngine.findWinners(cars);

        // then
        expect(winners).toEqual(expected);
      }
    );
  });
});
