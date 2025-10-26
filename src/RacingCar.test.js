import RacingCar from './RacingCar.js';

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
});
