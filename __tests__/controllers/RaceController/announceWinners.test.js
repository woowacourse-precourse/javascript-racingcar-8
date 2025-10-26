/* eslint-env jest */
import { MissionUtils } from '@woowacourse/mission-utils';
import RaceController from '../../../src/controllers/RaceController.js';
import RaceEngine from '../../../src/services/RaceEngine.js';
import Car from '../../../src/models/Car.js';

const getLogSpy = () => {
  const logSpy = jest.spyOn(MissionUtils.Console, 'print');
  logSpy.mockClear();
  return logSpy;
};

describe('RaceController', () => {
  let raceController;
  let raceEngine;
  let logSpy;

  beforeEach(() => {
    raceEngine = new RaceEngine();
    raceController = new RaceController(raceEngine);
    logSpy = getLogSpy();
  });

  afterEach(() => {
    jest.clearAllMocks();
    jest.restoreAllMocks();
  });

  describe('announceWinners', () => {
    test('findWinners가 호출되고, 반환된 우승자 목록이 출력된다(단일 우승자).', () => {
      // given
      const cars = [new Car('pobi', 3), new Car('woni', 2), new Car('jun', 1)];
      const winners = ['pobi'];
      const findSpy = jest
        .spyOn(raceEngine, 'findWinners')
        .mockReturnValue(winners);

      // when
      raceController.announceWinners(cars);

      // then
      expect(findSpy).toHaveBeenCalledTimes(1);
      expect(findSpy).toHaveBeenCalledWith(cars);

      // 출력 검증
      expect(logSpy).toHaveBeenCalledTimes(1);
      expect(logSpy).toHaveBeenCalledWith(
        expect.stringContaining('최종 우승자 : pobi')
      );
    });

    test('findWinners가 호출되고, 반환된 우승자 목록이 콤마로 구분되어 출력된다(복수 우승자).', () => {
      // given
      const cars = [new Car('pobi', 2), new Car('woni', 2), new Car('jun', 1)];
      const winners = ['pobi', 'woni'];
      const findSpy = jest
        .spyOn(raceEngine, 'findWinners')
        .mockReturnValue(winners);

      // when
      raceController.announceWinners(cars);

      // then
      expect(findSpy).toHaveBeenCalledTimes(1);
      expect(findSpy).toHaveBeenCalledWith(cars);

      // 출력 검증
      expect(logSpy).toHaveBeenCalledTimes(1);
      expect(logSpy).toHaveBeenCalledWith(
        expect.stringContaining('최종 우승자 : pobi, woni')
      );
    });
  });
});
