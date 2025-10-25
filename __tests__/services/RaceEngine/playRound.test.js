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
});
