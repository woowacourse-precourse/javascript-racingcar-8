import Car from '../src/models/Car.js';
import ErrorMessages  from '../src/constant/Error.js';

describe('Car', () => {
  test('자동차가 전진하면 position이 1 증가한다', () => {
    const car = new Car('pobi');
    car.move();
    expect(car.getPosition()).toBe(1);
  });

  test('자동차는 초기 위치 0을 가져야 한다', () => {
    const car = new Car('woni');
    expect(car.getPosition()).toBe(0);
  });

});
