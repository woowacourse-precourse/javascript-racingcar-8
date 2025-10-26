import Car from './Car.js';
import ERROR_MESSAGES from '../constants/errorMessages.js';

describe('Car', () => {
  describe('생성자', () => {
    test('유효한 입력이 주어지면 Car 인스턴스를 생성한다', () => {
      expect(() => new Car('pobi')).not.toThrow();
    });

    test('이름이 6자 이상이면 예외가 발생한다', () => {
      expect(() => new Car('longname')).toThrow(ERROR_MESSAGES.NAME_TOO_LONG);
    });

    test('이름이 비어 있으면 예외가 발생한다', () => {
      expect(() => new Car('')).toThrow(ERROR_MESSAGES.NAME_EMPTY);
    });
  });

  describe('move 메서드', () => {
    test('move 호출 시 위치가 1 증가한다', () => {
      // Arrange
      const car = new Car('pobi');

      // Act
      car.move();

      // Assert
      expect(car.getPosition()).toBe(1);
    });
  });

  describe('getName 메서드', () => {
    test('자동차의 이름을 반환한다', () => {
      // Arrange
      const car = new Car('pobi');

      // Act
      const name = car.getName();

      // Assert
      expect(name).toBe('pobi');
    });
  });

  describe('getPosition 메서드', () => {
    test('자동차의 현재 위치를 반환한다', () => {
      // Arrange
      const car = new Car('pobi');

      // Act
      const position = car.getPosition();

      // Assert
      expect(position).toBe(0);
    });
  });
});
