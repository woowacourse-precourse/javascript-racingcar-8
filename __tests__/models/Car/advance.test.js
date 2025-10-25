import Car from '../../../src/models/Car';

describe('Car', () => {
  describe('advance', () => {
    test('advance()는 현재 객체의 position 값을 1 증가 시킨다.', () => {
      // given
      const car = new Car('pobi', 0);

      // when
      car.advance();

      // then
      expect(car.getPosition()).toBe(1);
    });

    test('advance()의 호출 횟수만큼 현재 객체의 position 값을 증가 시킨다.', () => {
      //given
      const car = new Car('pobi', 0);

      // when
      car.advance();
      car.advance();
      car.advance();

      // then
      expect(car.getPosition()).toBe(3);
    });
  });
});
