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

  describe('자동차 이동 로직', () => {
    test('무작위 값이 4 이상이면 전진한다', () => {
      const car = new Car('pobi');

      const movedCar = car.move(4);

      expect(movedCar.getPosition()).toBe(1);
    });

    test('무작위 값이 4 미만이면 정지한다', () => {
      const car = new Car('pobi');

      const movedCar = car.move(3);

      expect(movedCar.getPosition()).toBe(0);
    });

    test('move 메서드는 원본 객체를 변경하지 않는다 (불변성)', () => {
      const car = new Car('pobi');

      const movedCar = car.move(5);

      expect(car.getPosition()).toBe(0);      
      expect(movedCar.getPosition()).toBe(1);  
    });

    test('연속으로 전진할 수 있다', () => {
      const car = new Car('pobi');

      const car1 = car.move(5);
      const car2 = car1.move(6);
      const car3 = car2.move(7);

      expect(car3.getPosition()).toBe(3);
    });
  });
});
