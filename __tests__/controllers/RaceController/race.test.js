import { MissionUtils } from '@woowacourse/mission-utils';
import RaceController from '../../../src/controllers/RaceController.js';
import Car from '../../../src/models/Car.js';

const getLogSpy = () => {
  const logSpy = jest.spyOn(MissionUtils.Console, 'print');
  logSpy.mockClear();
  return logSpy;
};

const mockRandoms = (numbers) => {
  MissionUtils.Random.pickNumberInRange = jest.fn();
  numbers.forEach((num) =>
    MissionUtils.Random.pickNumberInRange.mockReturnValueOnce(num)
  );
};

describe('RaceController', () => {
  let raceController;

  beforeEach(() => {
    raceController = new RaceController();
  });

  afterEach(() => {
    jest.clearAllMocks();
    jest.restoreAllMocks();
  });

  describe('race', () => {
    test('주어진 횟수만큼 라운드를 진행하며 각 라운드 결과를 순서대로 출력한다.', async () => {
      // given
      const MOVING_FORWARD = 4;
      const STOP = 3;
      const cars = [new Car('pobi', 0), new Car('woni', 0)];
      const attempts = 3;

      const expectedLogs = [
        '실행 결과',
        'pobi : -',
        'woni : ',
        '',
        'pobi : --',
        'woni : ',
        '',
        'pobi : ---',
        'woni : ',
        '',
      ];

      const logSpy = getLogSpy();

      mockRandoms([
        MOVING_FORWARD, // 1라운드 pobi 전진
        STOP, // 1라운드 woni 스톱
        MOVING_FORWARD, // 2라운드 pobi 전진
        STOP, // 2라운드 woni 스톱
        MOVING_FORWARD, // 3라운드 pobi 전진
        STOP, // 3라운드 woni 스톱
      ]);

      // when
      await raceController.race(cars, attempts);

      // then
      const printedLogs = logSpy.mock.calls.map((call) => call[0]);
      expect(printedLogs).toEqual(
        expectedLogs.map((text) => expect.stringContaining(text))
      );
    });
  });
});
