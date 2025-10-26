import Car from '../src/models/Car.js';
import RacingGame from '../src/service/RacingGame.js';

describe('RacingGame', () => {
  test('shouldMove가 true일 때만 전진한다', () => {
    const cars = [new Car('pobi'), new Car('crong')];
    const mockDecider = { shouldMove: () => true };
    const game = new RacingGame(cars, mockDecider);

    game.play(1);
    expect(cars[0].getPosition()).toBe(1);
    expect(cars[1].getPosition()).toBe(1);
  });

  test('shouldMove가 false이면 멈춘다', () => {
    const cars = [new Car('pobi'), new Car('crong')];
    const mockDecider = { shouldMove: () => false };
    const game = new RacingGame(cars, mockDecider);

    game.play(1);
    expect(cars[0].getPosition()).toBe(0);
    expect(cars[1].getPosition()).toBe(0);
  });
});
