import Car from '../src/models/Car.js';
import WinnerDecider from '../src/utils/WinnerDecider.js';

describe('WinnerDecider', () => {
  test('단독 우승자 판정', () => {
    const pobi = new Car('pobi');
    const jun = new Car('jun');
    pobi.move();
    const winners = WinnerDecider.getWinners([pobi, jun]);
    expect(winners).toEqual(['pobi']);
  });

  test('공동 우승자 판정', () => {
    const pobi = new Car('pobi');
    const jun = new Car('jun');
    pobi.move();
    jun.move();
    const winners = WinnerDecider.getWinners([pobi, jun]);
    expect(winners).toEqual(['pobi', 'jun']);
  });
});
