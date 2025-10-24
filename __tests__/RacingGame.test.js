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

  describe('라운드 진행', () => {
    test('한 라운드를 진행할 수 있다', () => {
      const game = new RacingGame(['pobi', 'woni']);
      const mockRandomGenerator = () => 5;

      const newGame = game.playRound(mockRandomGenerator);
      const cars = newGame.getCars();

      expect(cars[0].getPosition()).toBe(1);
      expect(cars[1].getPosition()).toBe(1);
    });

    test('playRound는 원본 게임 상태를 변경하지 않는다 (불변성)', () => {
      const game = new RacingGame(['pobi']);
      const mockRandomGenerator = () => 5;

      const newGame = game.playRound(mockRandomGenerator);

      expect(game.getCars()[0].getPosition()).toBe(0);
      expect(newGame.getCars()[0].getPosition()).toBe(1);
    });

    test('여러 라운드를 진행할 수 있다', () => {
      let game = new RacingGame(['pobi']);
      const mockRandomGenerator = () => 5;

      game = game.playRound(mockRandomGenerator);
      game = game.playRound(mockRandomGenerator);
      game = game.playRound(mockRandomGenerator);

      expect(game.getCars()[0].getPosition()).toBe(3);
    });

    test('각 자동차마다 다른 무작위 값을 적용할 수 있다', () => {
      const game = new RacingGame(['pobi', 'woni', 'jun']);
      let callCount = 0;
      const mockRandomGenerator = () => {
        const values = [5, 3, 4];
        return values[callCount++];
      };

      const newGame = game.playRound(mockRandomGenerator);
      const cars = newGame.getCars();

      expect(cars[0].getPosition()).toBe(1);
      expect(cars[1].getPosition()).toBe(0);
      expect(cars[2].getPosition()).toBe(1);
    });
  });


  describe('우승자 결정', () => {
    test('가장 멀리 간 자동차가 우승자다', () => {
      let game = new RacingGame(['pobi', 'woni', 'jun']);

      let callCount = 0;
      const mockRandomGenerator = () => {
        const values = [5, 3, 3];
        return values[callCount++ % 3];
      };

      game = game.playRound(mockRandomGenerator);
      game = game.playRound(mockRandomGenerator);
      game = game.playRound(mockRandomGenerator);

      const winners = game.getWinners();

      expect(winners).toEqual(['pobi']);
    });

    test('공동 우승자가 있을 수 있다', () => {
      let game = new RacingGame(['pobi', 'woni', 'jun']);

      let callCount = 0;
      const mockRandomGenerator = () => {
        const values = [5, 3, 5];
        return values[callCount++ % 3];
      };

      game = game.playRound(mockRandomGenerator);
      game = game.playRound(mockRandomGenerator);

      const winners = game.getWinners();

      expect(winners).toEqual(['pobi', 'jun']);
      expect(winners).toHaveLength(2);
    });

    test('모두 같은 위치면 모두가 우승자다', () => {
      let game = new RacingGame(['pobi', 'woni']);
      const mockRandomGenerator = () => 3;

      game = game.playRound(mockRandomGenerator);
      const winners = game.getWinners();

      expect(winners).toEqual(['pobi', 'woni']);
    });

    test('우승자는 자동차 이름 배열로 반환된다', () => {
      const game = new RacingGame(['pobi']);

      const winners = game.getWinners();

      expect(Array.isArray(winners)).toBe(true);
      expect(winners[0]).toBe('pobi');
    });
  });
});
