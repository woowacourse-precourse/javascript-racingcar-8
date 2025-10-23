import Car from '../../src/models/Car';

describe('Car', () => {
  describe('constructor', () => {
    test('기본 생성자로 객체 생성 시 position의 기본값은 0이어야 한다.', () => {
      const car = new Car('pobi');
      expect(car.getPosition()).toBe(0);
    });
  });

  describe('getter', () => {
    test('getName()은 현재 객체의 name 값을 반환한다.', () => {
      const car = new Car('pobi');
      expect(car.getName()).toBe('pobi');
    });

    test('getPosition()은 현재 객체의 position 값을 반환한다.', () => {
      const car = new Car('pobi', 3);
      expect(car.getPosition()).toBe(3);
    });
  });
});
