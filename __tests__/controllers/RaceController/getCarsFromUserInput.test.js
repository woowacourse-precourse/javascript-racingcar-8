import RaceController from '../../../src/controllers/RaceController.js';
import InputView from '../../../src/views/InputView.js';
import Car from '../../../src/models/Car.js';

describe('RaceController', () => {
  let raceController;

  beforeEach(() => {
    raceController = new RaceController();
  });

  afterEach(() => {
    jest.clearAllMocks();
    jest.restoreAllMocks();
  });

  describe('getCarsFromUserInput', () => {
    test('사용자로부터 자동차 이름을 입력받아 검증 후 Car[]로 반환한다.', async () => {
      // given
      jest.spyOn(InputView, 'readLine').mockResolvedValue('pobi,woni,jun');

      // when
      const cars = await raceController.getCarsFromUserInput();

      // then
      expect(cars).toHaveLength(3);
      cars.forEach((c) => expect(c).toBeInstanceOf(Car));
      expect(cars.map((c) => c.getName())).toEqual(['pobi', 'woni', 'jun']);
      expect(cars.map((c) => c.getPosition())).toEqual([0, 0, 0]);
    });

    test('잘못된 값을 입력하면 에러를 던진다(접두사는 start()에서 처리).', async () => {
      // given
      jest.spyOn(InputView, 'readLine').mockResolvedValue('pobi,woni,jun123'); // 6자 이상 등 규칙 위반 상황

      // when + then
      await expect(raceController.getCarsFromUserInput()).rejects.toThrow();
    });
  });
});
