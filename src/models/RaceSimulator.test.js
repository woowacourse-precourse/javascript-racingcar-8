import { Random } from '@woowacourse/mission-utils';
import RaceSimulator from './RaceSimulator.js';
import TEST_CONFIG from '../constants/testConfig.js';
import ERROR_MESSAGES from '../constants/errorMessages.js';

Random.pickNumberInRange = jest.fn();

describe('RaceSimulator', () => {
  beforeEach(() => {
    Random.pickNumberInRange.mockClear();
  });

  describe('생성자', () => {
    test('유효한 입력이 주어지면 RaceSimulator 인스턴스를 생성한다', () => {
      expect(() => new RaceSimulator('pobi,woni', 5)).not.toThrow();
    });

    test('시도 횟수가 양수가 아니면 예외가 발생한다', () => {
      expect(() => new RaceSimulator('pobi,woni', 0)).toThrow(
        ERROR_MESSAGES.ATTEMPT_COUNT_NOT_POSITIVE
      );
      expect(() => new RaceSimulator('pobi,woni', -1)).toThrow(
        ERROR_MESSAGES.ATTEMPT_COUNT_NOT_POSITIVE
      );
    });

    test('시도 횟수가 정수가 아니면 예외가 발생한다', () => {
      expect(() => new RaceSimulator('pobi,woni', 1.1)).toThrow(
        ERROR_MESSAGES.ATTEMPT_COUNT_NOT_INTEGER
      );
    });
  });

  describe('executeStep 메서드', () => {
    test('한 스텝 실행 후 각 자동차의 이름과 위치를 반환한다', () => {
      // Arrange
      Random.pickNumberInRange.mockReturnValue(TEST_CONFIG.MOVING_FORWARD);
      const simulator = new RaceSimulator('pobi,woni', 5);

      // Act
      const result = simulator.executeStep();

      // Assert
      expect(result).toEqual([
        ['pobi', 1],
        ['woni', 1],
      ]);
    });

    test('스텝 실행 시 남은 시도 횟수가 감소한다', () => {
      // Arrange
      Random.pickNumberInRange.mockReturnValue(TEST_CONFIG.MOVING_FORWARD);
      const simulator = new RaceSimulator('pobi,woni', 2);

      // Assert: 초기 상태
      expect(simulator.hasRemainingAttempts()).toBe(true);

      // Act & Assert: 1회 실행 후
      simulator.executeStep();
      expect(simulator.hasRemainingAttempts()).toBe(true);

      // Act & Assert: 2회 실행 후
      simulator.executeStep();
      expect(simulator.hasRemainingAttempts()).toBe(false);
    });
  });

  describe('hasRemainingAttempts 메서드', () => {
    test('남은 시도 횟수가 있으면 true를 반환한다', () => {
      // Arrange
      const simulator = new RaceSimulator('pobi,woni', 5);

      // Act
      const result = simulator.hasRemainingAttempts();

      // Assert
      expect(result).toBe(true);
    });

    test('남은 시도 횟수가 없으면 false를 반환한다', () => {
      // Arrange
      Random.pickNumberInRange.mockReturnValue(TEST_CONFIG.MOVING_FORWARD);
      const simulator = new RaceSimulator('pobi,woni', 1);

      // Act
      simulator.executeStep();
      const result = simulator.hasRemainingAttempts();

      // Assert
      expect(result).toBe(false);
    });
  });

  describe('getRaceWinners 메서드', () => {
    test('가장 멀리 간 자동차의 이름을 반환한다', () => {
      // Arrange
      Random.pickNumberInRange
        .mockReturnValueOnce(TEST_CONFIG.MOVING_FORWARD)
        .mockReturnValueOnce(TEST_CONFIG.STOP)
        .mockReturnValueOnce(TEST_CONFIG.MOVING_FORWARD)
        .mockReturnValueOnce(TEST_CONFIG.MOVING_FORWARD);
      const simulator = new RaceSimulator('pobi,woni', 2);

      // Act
      simulator.executeStep();
      simulator.executeStep();
      const winners = simulator.getRaceWinners();

      // Assert
      expect(winners).toEqual(['pobi']);
    });

    test('동률이면 모든 우승자를 반환한다', () => {
      // Arrange
      Random.pickNumberInRange.mockReturnValue(TEST_CONFIG.MOVING_FORWARD);
      const simulator = new RaceSimulator('pobi,woni', 2);

      // Act
      simulator.executeStep();
      simulator.executeStep();
      const winners = simulator.getRaceWinners();

      // Assert
      expect(winners).toEqual(['pobi', 'woni']);
    });
  });
});
