import { MissionUtils } from '@woowacourse/mission-utils';
import RaceController from '../../../src/controllers/RaceController.js';
import Car from '../../../src/models/Car.js';

const getLogSpy = () => {
  const logSpy = jest.spyOn(MissionUtils.Console, 'print');
  logSpy.mockClear();
  return logSpy;
};

describe('RaceController', () => {
  let raceController;

  beforeEach(() => {
    raceController = new RaceController();
    logSpy = getLogSpy();
  });

  afterEach(() => {
    jest.clearAllMocks();
    jest.restoreAllMocks();
  });

  describe('announceWinners', () => {
    test('우승자가 한 명일 때, 해당 우승자 이름을 콘솔에 출력한다.', () => {
      // given
      const cars = [new Car('pobi', 3), new Car('woni', 2), new Car('jun', 1)];
      const expectedLog = '최종 우승자 : pobi';

      // when
      raceController.announceWinners(cars);

      // then
      expect(logSpy).toHaveBeenCalledTimes(1);
      expect(logSpy).toHaveBeenCalledWith(expect.stringContaining(expectedLog));
    });

    test('우승자가 여러 명일 때, 우승자 목록을 콤마로 구분해 콘솔에 출력한다.', () => {
      // given
      const cars = [new Car('pobi', 2), new Car('woni', 2), new Car('jun', 1)];
      const expectedLog = '최종 우승자 : pobi, woni';

      // when
      raceController.announceWinners(cars);

      // then
      expect(logSpy).toHaveBeenCalledTimes(1);
      expect(logSpy).toHaveBeenCalledWith(expect.stringContaining(expectedLog));
    });
  });
});
