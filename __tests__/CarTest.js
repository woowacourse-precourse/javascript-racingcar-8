import Car from '../src/model/Car';

describe('Car 테스트', () => {
  test('전진 테스트', () => {
    const car = new Car('pobi');
    const number = 4;

    car.move(number);

    expect(car.moveCount).toBe(1);
  });

  test('정지 테스트', () => {
    const car = new Car('pobi');
    const number = 3;

    car.move(number);

    expect(car.moveCount).toBe(0);
  });
});
