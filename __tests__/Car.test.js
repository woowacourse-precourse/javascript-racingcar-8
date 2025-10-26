import Car from '../src/models/Car.js';
import ErrorMessages  from '../src/constant/Error.js';

describe('Car', () => {
  test('자동차가 전진하면 position이 1 증가한다', () => {
    const car = new Car('pobi');
    car.move();
    expect(car.getPosition()).toBe(1);
  });

  test('자동차 이름이 비어 있으면 예외 발생', () => {
    expect(() => new Car('')).toThrow(ErrorMessages.EMPTY_CAR_NAME);
  });

  test('자동차 이름이 5자를 초과하면 예외 발생', () => {
    expect(() => new Car('foobar')).toThrow(ErrorMessages.LONG_CAR_NAME);
  });
});
