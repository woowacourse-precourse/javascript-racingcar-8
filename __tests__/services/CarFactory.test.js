import CarFactory from '../../src/services/CarFactory.js';
import Car from '../../src/models/Car.js';

describe('CarFactory', () => {
  describe('toCars', () => {
    test('이름 배열을 받아 Car 인스턴스 배열을 생성한다.', () => {
      const carNames = ['A', 'B', 'C'];
      const cars = CarFactory.toCars(carNames);

      expect(cars).toHaveLength(carNames.length);

      cars.forEach((car, i) => {
        expect(car).toBeInstanceOf(Car);
        expect(car.name).toEqual(carNames[i]);
      });
    });
  });
});
