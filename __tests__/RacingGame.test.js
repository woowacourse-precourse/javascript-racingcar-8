import RacingGame from '../src/model/racingGame.js';

describe('RacingGame 클래스 테스트', () => {
  describe('게임 초기화', () => {
    test('자동차 이름 배열로 게임을 생성할 수 있다', () => {
      const carNames = ['pobi', 'woni', 'jun'];

      const game = new RacingGame(carNames);
      const cars = game.getCars();

      expect(cars).toHaveLength(3);
      expect(cars[0].getName()).toBe('pobi');
      expect(cars[1].getName()).toBe('woni');
      expect(cars[2].getName()).toBe('jun');
    });

    test('모든 자동차의 초기 위치는 0이다', () => {
      const carNames = ['pobi', 'woni'];

      const game = new RacingGame(carNames);
      const cars = game.getCars();

      cars.forEach(car => {
        expect(car.getPosition()).toBe(0);
      });
    });

    test('getCars()는 원본 배열을 반환하지 않는다 (불변성)', () => {
      const game = new RacingGame(['pobi', 'woni']);

      const cars1 = game.getCars();
      const cars2 = game.getCars();

      expect(cars1).not.toBe(cars2);
    });
  });
});
