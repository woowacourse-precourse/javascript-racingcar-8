import Car from '../src/Car.js';

describe('Car 클래스 테스트', () => {
  test('이동거리가 4보다 작으면 전진하지 않는다.', () => {
    const car = new Car('pobi');

    car.move(3);

    expect(car.position).toBe(0);
  });

  test('이동거리가 4 이상이면 한칸 전진한다.', () => {
    const car = new Car('pobi');

    car.move(5);

    expect(car.position).toBe(1);
  });
});
