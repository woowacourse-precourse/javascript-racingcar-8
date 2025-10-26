import RaceController from '../../../src/controllers/RaceController.js';
import Car from '../../../src/models/Car.js';

describe('RaceController/start', () => {
  let raceController;

  beforeEach(() => {
    raceController = new RaceController();
  });

  afterEach(() => {
    jest.clearAllMocks();
    jest.restoreAllMocks();
  });

  test('정상 시나리오: 자동차 이름 입력 → 시도 횟수 입력 → 레이스 실행 → 우승자 발표', async () => {
    // given
    const mockCars = [new Car('pobi', 0), new Car('woni', 0)];

    jest
      .spyOn(raceController, 'getCarsFromUserInput')
      .mockResolvedValue(mockCars);
    jest
      .spyOn(raceController, 'getAttemptCountFromUserInput')
      .mockResolvedValue(3);
    const raceSpy = jest.spyOn(raceController, 'race').mockImplementation();
    const announceSpy = jest
      .spyOn(raceController, 'announceWinners')
      .mockImplementation();

    // when
    await raceController.start();

    // then
    expect(raceSpy).toHaveBeenCalledTimes(1);
    expect(raceSpy).toHaveBeenCalledWith(mockCars, 3);

    expect(announceSpy).toHaveBeenCalledTimes(1);
    expect(announceSpy).toHaveBeenCalledWith(mockCars);
  });

  test('자동차 입력 단계에서 예외 발생 시 에러가 전파된다.', async () => {
    // given
    jest
      .spyOn(raceController, 'getCarsFromUserInput')
      .mockRejectedValue(new Error('[ERROR] 자동차 이름이 유효하지 않습니다.'));

    // when + then
    await expect(raceController.start()).rejects.toThrow('[ERROR]');
  });

  test('시도할 횟수 입력 단계에서 예외 발생 시 에러가 전파된다.', async () => {
    // given
    const mockCars = [new Car('pobi', 0), new Car('woni', 0)];

    jest
      .spyOn(raceController, 'getCarsFromUserInput')
      .mockResolvedValue(mockCars);

    jest
      .spyOn(raceController, 'getAttemptCountFromUserInput')
      .mockRejectedValue(
        new Error('[ERROR] 시도한 횟수가 양의 정수가 아닙니다.')
      );

    // when + then
    await expect(raceController.start()).rejects.toThrow('[ERROR]');
  });
});
