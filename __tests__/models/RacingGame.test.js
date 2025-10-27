import RacingGame from '../../src/models/RacingGame';

describe('RacingGame 모델', () => {
  describe('인스턴스 생성', () => {
    test('생성한 인스턴스는 RacingGame 클래스', () => {
      // given
      const carName = ['pobi', 'woni', 'jun'];

      // when
      const game = new RacingGame(carName);

      // then
      expect(game).toBeInstanceOf(RacingGame);
    });

    test('getCars()로 얻은 리턴값은 인풋이 차례대로 Car모델로 변환되어 만들어진 어레이다.', () => {
      // given
      const carName = ['pobi', 'woni', 'jun'];

      // when
      const game = new RacingGame(carName);
      const cars = game.getCars();

      // then
      expect(cars).toHaveLength(3);
      expect(cars[0].getName()).toBe('pobi');
      expect(cars[2].getName()).toBe('jun');
    });
  });

  describe('playRound() 메소드', () => {
    test('한 라운드 실행 후 차들의 위치 테스트', () => {
      // given
      const carName = ['pobi', 'woni', 'jun'];
      const game = new RacingGame(carName);
      const goAndStopArray = [true, false, true];

      // when
      game.playRound(goAndStopArray);
      const cars = game.getCars();

      // then
      expect(cars[0].getPosition()).toBe(1);
      expect(cars[1].getPosition()).toBe(0);
      expect(cars[2].getPosition()).toBe(1);
    });

    test('여러 라운드 실행 후 차의 위치 테스트', () => {
      // given
      const carName = ['pobi'];
      const game = new RacingGame(carName);

      // when
      game.playRound([true]);
      game.playRound([true]);
      game.playRound([false]);
      game.playRound([true]);
      const cars = game.getCars();

      // then
      expect(cars[0].getPosition()).toBe(3);
    });
  });

  describe('getWinnerArray() 메소드', () => {
    test('가장 많이 전진한 자동차가 한 대일 때 테스트', () => {
      // given
      const game = new RacingGame(['pobi', 'woni', 'jun']);
      game.playRound([true, false, true]);
      game.playRound([true, false, false]);

      // when
      const winners = game.getWinnerArray();

      // then
      expect(winners).toHaveLength(1);
      expect(winners[0].getName()).toBe('pobi');
    });

    test('가장 많이 전진한 자동차가 여러 대일 때 테스트', () => {
      // given
      const game = new RacingGame(['pobi', 'woni', 'jun']);
      game.playRound([false, false, true]);
      game.playRound([true, false, false]);

      // when
      const winners = game.getWinnerArray();

      // then
      expect(winners).toHaveLength(2);
      expect(winners[0].getName()).toBe('pobi');
      expect(winners[1].getName()).toBe('jun');
    });

    test('모두 전진하지 않았을때 모두가 우승자가 된다', () => {
      // given
      const game = new RacingGame(['pobi', 'woni', 'jun']);
      game.playRound([false, false, false]);

      // when
      const winners = game.getWinnerArray();

      // then
      expect(winners).toHaveLength(game.getCars().length);
    });
  });
});
