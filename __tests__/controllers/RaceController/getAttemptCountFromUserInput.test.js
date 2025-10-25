import RaceController from '../../../src/controllers/RaceController.js';
import InputView from '../../../src/views/InputView.js';

describe('RaceController', () => {
  let raceController;

  beforeEach(() => {
    raceController = new RaceController();
  });

  afterEach(() => {
    jest.clearAllMocks();
    jest.restoreAllMocks();
  });

  describe('getAttemptCountFromUserInput', () => {
    test('사용자 입력값을 검증 후 시도 횟수를 숫자 형태로 반환한다.', async () => {
      // given
      jest.spyOn(InputView, 'readLine').mockResolvedValue('5');

      // when
      const attempts = await raceController.getAttemptCountFromUserInput();

      // then
      expect(typeof attempts).toEqual('number');
      expect(attempts).toEqual(5);
    });

    test('잘못된 값을 입력하면 에러를 던진다(접두사는 start()에서 처리).', async () => {
      // given
      jest.spyOn(InputView, 'readLine').mockResolvedValue('오');

      // when + then
      await expect(
        raceController.getAttemptCountFromUserInput()
      ).rejects.toThrow();
    });
  });
});
