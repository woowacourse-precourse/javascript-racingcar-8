import RaceEngine from '../../src/services/RaceEngine.js';
import RandomProvider from '../../src/services/RandomProvider.js';
import Car from '../../src/models/Car.js';

describe('RaceEngine', () => {
  let raceEngine;

  beforeEach(() => {
    raceEngine = new RaceEngine();
  });

  afterEach(() => {
    jest.clearAllMocks();
    jest.restoreAllMocks();
  });

  describe('shouldAdvance', () => {
    let randSpy;

    beforeEach(() => {
      randSpy = jest.spyOn(RandomProvider, 'pick0to9');
    });

    test.each([4, 5, 6, 7, 8, 9])(
      '무작위 값이 %i(이)면 true를 반환한다 (4 이상)',
      (val) => {
        // given
        randSpy.mockReturnValue(val);

        // when
        const result = raceEngine.shouldAdvance();

        // then
        expect(result).toBe(true);
        expect(randSpy).toHaveBeenCalledTimes(1);
      }
    );

    test.each([0, 1, 2, 3])(
      '무작위 값이 %i(이)면 false를 반환한다 (4 미만)',
      (val) => {
        // given
        randSpy.mockReturnValue(val);

        // when
        const result = raceEngine.shouldAdvance();

        // then
        expect(result).toBe(false);
        expect(randSpy).toHaveBeenCalledTimes(1);
      }
    );
  });

  describe('playRound', () => {
    test('조건에 따라 advance 호출되고 스냅샷이 반환된다.', () => {
      // given
      const cars = [new Car('pobi'), new Car('woni'), new Car('jun')];

      jest
        .spyOn(RaceEngine.prototype, 'shouldAdvance')
        .mockReturnValueOnce(true) // pobi
        .mockReturnValueOnce(false) // woni
        .mockReturnValueOnce(true); // jun

      const advanceSpy = jest.spyOn(Car.prototype, 'advance');

      // when
      const snapshot = raceEngine.playRound(cars);

      // then
      expect(snapshot).toEqual([
        { name: 'pobi', position: 1 },
        { name: 'woni', position: 0 },
        { name: 'jun', position: 1 },
      ]);

      expect(advanceSpy).toHaveBeenCalledTimes(2);
    });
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
