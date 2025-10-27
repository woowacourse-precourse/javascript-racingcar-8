import RacingGame from '../src/domain/RacingGame.js';

describe('RacingGame 클래스 테스트', () => {
  test('자동차 이름들과 시도 횟수로 게임을 생성한다', () => {
    const game = new RacingGame(['pobi', 'woni'], 5);
    
    expect(game).toBeDefined();
  });

  test('지정된 횟수만큼 경주를 진행한다', () => {
    const game = new RacingGame(['pobi', 'woni'], 3);
    
    const generateRandomValues = () => [4, 5];
    game.play(generateRandomValues);
    
    const results = game.getResults();
    
    expect(results).toHaveLength(3);
  });

  test('각 라운드마다 자동차들의 상태를 기록한다', () => {
    const game = new RacingGame(['pobi', 'woni'], 2);
    
    let callCount = 0;
    const generateRandomValues = () => {
      callCount++;
      if (callCount === 1) return [5, 3];
      return [2, 6];
    };
    
    game.play(generateRandomValues);
    
    const results = game.getResults();
    
    expect(results[0]).toEqual([
      { name: 'pobi', position: 1 },
      { name: 'woni', position: 0 }
    ]);
    
    expect(results[1]).toEqual([
      { name: 'pobi', position: 1 },
      { name: 'woni', position: 1 }
    ]);
  });

  test('우승자를 반환한다', () => {
    const game = new RacingGame(['pobi', 'woni', 'jun'], 2);
    
    const generateRandomValues = () => [5, 3, 6];
    game.play(generateRandomValues);
    
    const winners = game.getWinners();
    
    expect(winners).toHaveLength(2);
    expect(winners.map(w => w.name)).toEqual(expect.arrayContaining(['pobi', 'jun']));
  });

  test('단독 우승자를 찾는다', () => {
    const game = new RacingGame(['pobi', 'woni'], 1);
    
    const generateRandomValues = () => [5, 2];
    game.play(generateRandomValues);
    
    const winners = game.getWinners();
    
    expect(winners).toHaveLength(1);
    expect(winners[0].name).toBe('pobi');
  });
});