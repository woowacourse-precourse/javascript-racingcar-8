import { Random } from '@woowacourse/mission-utils';
import { createCars, runOneStep } from './raceUtils.js';
import TEST_CONFIG from '../../constants/testConfig.js';
import ERROR_MESSAGES from '../../constants/errorMessages.js';

Random.pickNumberInRange = jest.fn();

describe('raceUtils', () => {
  describe('createCars', () => {
    test('쉼표로 구분된 이름으로 자동차 배열을 생성한다', () => {
      // Arrange
      const names = 'pobi,woni,jun';

      // Act
      const cars = createCars(names);

      // Assert
      expect(cars).toHaveLength(3);
      expect(cars[0].getName()).toBe('pobi');
      expect(cars[1].getName()).toBe('woni');
      expect(cars[2].getName()).toBe('jun');
    });

    test('이름 앞뒤에 공백이 있는 경우 공백을 제거한다', () => {
      // Arrange
      const names = ' pobi , woni , jun ';

      // Act
      const cars = createCars(names);

      // Assert
      expect(cars[0].getName()).toBe('pobi');
      expect(cars[1].getName()).toBe('woni');
      expect(cars[2].getName()).toBe('jun');
    });

    test('중복된 이름이 있으면 예외가 발생한다', () => {
      expect(() => createCars('pobi,woni,pobi')).toThrow(ERROR_MESSAGES.NAME_DUPLICATED);
      expect(() => createCars('pobi, woni, pobi')).toThrow(ERROR_MESSAGES.NAME_DUPLICATED);
    });
  });

  describe('runOneStep', () => {
    test('랜덤 값이 4 이상이면 자동차가 전진한다', () => {
      // Arrange
      Random.pickNumberInRange.mockReturnValue(TEST_CONFIG.MOVING_FORWARD);
      const cars = createCars('pobi');

      // Act
      runOneStep(cars);

      // Assert
      expect(cars[0].getPosition()).toBe(1);
    });

    test('랜덤 값이 4 미만이면 자동차가 전진하지 않는다', () => {
      // Arrange
      Random.pickNumberInRange.mockReturnValue(TEST_CONFIG.STOP);
      const cars = createCars('pobi');

      // Act
      runOneStep(cars);

      // Assert
      expect(cars[0].getPosition()).toBe(0);
    });

    test('각 자동차의 전진 여부는 독립적으로 결정된다', () => {
      // Arrange
      Random.pickNumberInRange
        .mockReturnValueOnce(TEST_CONFIG.MOVING_FORWARD)
        .mockReturnValueOnce(TEST_CONFIG.STOP);
      const cars = createCars('pobi,woni');

      // Act
      runOneStep(cars);

      // Assert
      expect(cars[0].getPosition()).toBe(1);
      expect(cars[1].getPosition()).toBe(0);
    });
  });
});
