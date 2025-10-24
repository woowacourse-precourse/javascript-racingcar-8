import Car from '../src/model/car.js';

describe('Car 클래스 테스트', () => {
  test('자동차 이름을 가진 Car 객체를 생성할 수 있다', () => {
    const name = 'pobi';
    const car = new Car(name);
    expect(car.getName()).toBe('pobi');
  });

  test('초기 위치는 0이다', () => {
    const car = new Car('pobi');
    const position = car.getPosition();
    expect(position).toBe(0);
  });

  test('특정 위치를 지정하여 Car 객체를 생성할 수 있다', () => {
    const car = new Car('pobi', 3);
    expect(car.getPosition()).toBe(3);
  });
});
