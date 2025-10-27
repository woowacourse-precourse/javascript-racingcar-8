import Car from '../src/model/Car';

describe('Car 테스트', () => {
  test('전진 테스트', () => {
    // given
    const car = new Car('pobi');

    // when
    car.move();

    // then
    expect(car.moveCount).toBe(1);
  });
});
