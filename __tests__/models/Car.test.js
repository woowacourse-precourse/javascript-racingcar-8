import Car from '../../src/models/Car';

describe('Car', () => {
  describe('constructor', () => {
    test('기본 생성자로 객체 생성 시 position의 기본값은 0이어야 한다.', () => {
      const car = new Car('pobi');
      expect(car.getPosition()).toBe(0);
    });
  });
});
