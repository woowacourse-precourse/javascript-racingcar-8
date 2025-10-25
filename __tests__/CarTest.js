import Car from '../src/model/Car';

describe('Car 테스트', () => {
  test('전진 테스트', () => {
    const car = new Car('pobi');

    car.move();

    expect(car.moveCount).toBe(1);
  });
});
