import { findWinners } from '../src/utils/winner.js';
import Car from '../src/models/Car.js';

describe('승자 찾기', () => {
  test('혼자 1등', () => {
    const red = new Car('red');
    const blue = new Car('blue');
    const green = new Car('green');

    red.move();
    red.move();
    red.move();
    blue.move();
    green.move();

    const winners = findWinners([red, blue, green]);
    expect(winners).toEqual(['red']);
  });

  test('공동 1등도 찾기', () => {
    const alpha = new Car('alpha');
    const beta = new Car('beta');
    const gamma = new Car('gamma');

    alpha.move();
    alpha.move();
    beta.move();
    beta.move();
    gamma.move();

    const winners = findWinners([alpha, beta, gamma]);
    expect(winners).toContain('alpha');
    expect(winners).toContain('beta');
    expect(winners).toHaveLength(2);
  });

  test('전부 안움직이면 전부 공동 1등', () => {
    const neo = new Car('neo');
    const trinity = new Car('trinity');
    const morpheus = new Car('morpheus');

    const winners = findWinners([neo, trinity, morpheus]);
    expect(winners).toHaveLength(3);
  });
});
