/* eslint-env jest */
import RaceController from '../../../src/controllers/RaceController.js';
import RaceEngine from '../../../src/services/RaceEngine.js';
import Car from '../../../src/models/Car.js';
import OutputView from '../../../src/views/OutputView.js';

describe('RaceController', () => {
  let raceController;
  let raceEngine;

  beforeEach(() => {
    raceEngine = new RaceEngine(); // DI
    raceController = new RaceController(raceEngine);
  });

  afterEach(() => {
    jest.clearAllMocks();
    jest.restoreAllMocks();
  });

  describe('test', () => {
    test('주어진 횟수만큼 라운드를 진행한다.', () => {
      // given
      const cars = [new Car('pobi', 0), new Car('woni', 0)];
      const attempts = 3;

      const playRoundSpy = jest
        .spyOn(raceEngine, 'playRound')
        .mockReturnValue([]); // 스냅샷 내용은 이 테스트에서 중요 X

      // when
      raceController.race(cars, attempts);

      // then
      expect(playRoundSpy).toHaveBeenCalledTimes(attempts);
      // 매 호출마다 동일 배열 전달 확인
      expect(playRoundSpy).toHaveBeenNthCalledWith(1, cars);
      expect(playRoundSpy).toHaveBeenNthCalledWith(2, cars);
      expect(playRoundSpy).toHaveBeenNthCalledWith(3, cars);
    });

    test('실행 헤더를 한 번 출력하고, 각 라운드 결과를 매 라운드마다 출력한다.', () => {
      // given
      const cars = [new Car('pobi', 0), new Car('woni', 0)];
      const attempts = 3;

      // OutputView는 static 메서드이므로 클래스에 spyOn 해야 함
      const headerSpy = jest
        .spyOn(OutputView, 'printExecutionHeader')
        .mockImplementation(() => {});
      const roundSpy = jest
        .spyOn(OutputView, 'printRoundResult')
        .mockImplementation(() => {});

      // playRound가 뭔가를 반환해야 roundSpy 인자 타입도 맞출 수 있음(선택)
      jest.spyOn(raceEngine, 'playRound').mockReturnValue([
        { name: 'pobi', position: 1 },
        { name: 'woni', position: 0 },
      ]);

      // when
      raceController.race(cars, attempts);

      // then
      expect(headerSpy).toHaveBeenCalledTimes(1);
      expect(roundSpy).toHaveBeenCalledTimes(attempts);

      // 각 호출이 스냅샷 배열을 받았는지(간단 확인)
      for (let i = 1; i <= attempts; i++) {
        expect(roundSpy).toHaveBeenNthCalledWith(
          i,
          expect.arrayContaining([
            expect.objectContaining({
              name: 'pobi',
              position: expect.any(Number),
            }),
            expect.objectContaining({
              name: 'woni',
              position: expect.any(Number),
            }),
          ])
        );
      }
    });
  });
});
