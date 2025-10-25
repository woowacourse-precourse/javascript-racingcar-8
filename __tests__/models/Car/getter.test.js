import Car from '../../../src/models/Car';

describe('Car', () => {
  describe('getter', () => {
    test('getName 메서드는 현재 Car 객체의 name 값을 반환한다.', () => {
      const car = new Car('pobi');
      expect(car.getName()).toBe('pobi');
    });

    test('getPosition 메서드는 현재 Car 객체의 position 값을 반환한다.', () => {
      const car = new Car('pobi', 3);
      expect(car.getPosition()).toBe(3);
    });
  });
});
