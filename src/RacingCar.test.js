import { Random } from '@woowacourse/mission-utils';
import RacingCar from './RacingCar.js';

const mockRandom = jest.spyOn(Random, 'pickNumberInRange');

describe('RacingCar 모듈 테스트', () => {
  test('이름 배열을 받으면, 올바른 자동차 객체 배열을 생성한다.', () => {
    // 1. Given
    const names = ['pobi', 'woni', 'jun'];
    // 2. When
    const cars = RacingCar.createCars(names);
    // 3. Then
    const expected = [
      { name: 'pobi', move: 0 },
      { name: 'woni', move: 0 },
      { name: 'jun', move: 0 },
    ];

    // 4. Assertion
    expect(cars).toEqual(expected);
  });

  test('랜덤 숫자가 4 이상이면, 자동차는 전진한다. (move + 1).', () => {
    // Given
    //    mockRandom이 항상 4를 반환하도록 설정
    mockRandom.mockReturnValue(4);
    const cars = [{ name: 'pobi', move: 0 }];

    // When
    const updatedCars = RacingCar.raceOnce(cars);

    // Then
    expect(updatedCars).toEqual([{ name: 'pobi', move: 1 }]);
  });

  test('랜덤 숫자가 3 이하이면, 자동차는 멈춘다. (move: 0).', () => {
    // Given
    //    mockRandom이 항상 3을 반환하도록 설정
    mockRandom.mockReturnValue(3);
    const cars = [{ name: 'pobi', move: 0 }];

    // When
    const updatedCars = RacingCar.raceOnce(cars);

    // Then
    expect(updatedCars).toEqual([{ name: 'pobi', move: 0 }]);
  });

  // --- 여기부터 추가 ---
  describe('getWinners 우승자 판별 테스트', () => {
    test('가장 많이 전진한 자동차(단독 우승)의 이름 배열을 반환한다.', () => {
      // 1. Given
      const cars = [
        { name: 'pobi', move: 5 }, // 우승
        { name: 'woni', move: 3 },
        { name: 'jun', move: 1 },
      ];

      // 2. When
      const winners = RacingCar.getWinners(cars);

      // 3. Then
      expect(winners).toEqual(['pobi']);
    });

    test('가장 많이 전진한 자동차(공동 우승)들의 이름 배열을 반환한다.', () => {
      // 1. Given
      const cars = [
        { name: 'pobi', move: 5 }, // 우승
        { name: 'woni', move: 3 },
        { name: 'jun', move: 5 }, // 우승
      ];

      // 2. When
      const winners = RacingCar.getWinners(cars);

      // 3. Then
      expect(winners).toEqual(['pobi', 'jun']);
    });

    test('모든 자동차가 멈춰있을 경우(move: 0) 모두를 우승자로 반환한다.', () => {
      // 1. Given
      const cars = [
        { name: 'pobi', move: 0 },
        { name: 'woni', move: 0 },
        { name: 'jun', move: 0 },
      ];

      // 2. When
      const winners = RacingCar.getWinners(cars);

      // 3. Then
      expect(winners).toEqual(['pobi', 'woni', 'jun']);
    });
  });
});
