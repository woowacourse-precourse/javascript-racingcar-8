import RandomProvider from '../../../src/services/RandomProvider';

describe('RandomProvider', () => {
  describe('pick0to9', () => {
    test('0~9 사이의 정수를 반환한다.', () => {
      //given
      // when
      const result = RandomProvider.pick0to9();

      // then
      expect(Number.isInteger(result)).toBe(true);
      expect(result).toBeGreaterThanOrEqual(0);
      expect(result).toBeLessThanOrEqual(9);
    });
  });
});
