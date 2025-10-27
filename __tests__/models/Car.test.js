import Car from '../../src/models/Car';

describe('Car 클래스', () => {
  describe('이름 검증', () => {
    test('이름이 5자를 초과하면 에러 발생', () => {
      // given
      const longName = 'abcde12345';

      // when & then
      expect(() => new Car(longName)).toThrow('[ERROR]');
    });
  });

  describe('생성 테스트', () => {
    test('이름, 위치 출력', () => {
      // given
      const name = 'pobi';

      // when
      const car = new Car(name);

      // then
      expect(car.getName()).toBe('pobi');
      expect(car.getPosition()).toBe(0);
    });
  });

  describe('move() 메소드', () => {
    test('move(true) 테스트', () => {
      // given
      const car = new Car('pobi');

      // when
      car.move(true);

      // then
      expect(car.getPosition()).toBe(1);
    });

    test('move(false) 테스트', () => {
      // given
      const car = new Car('pobi');

      // when
      car.move(false);

      // then
      expect(car.getPosition()).toBe(0);
    });

    test('여러번 이동 테스트', () => {
      // given
      const car = new Car('pobi');

      // when
      car.move(true);
      car.move(true);
      car.move(false);
      car.move(true);

      // then
      expect(car.getPosition()).toBe(3);
    });
  });

  describe('getPositionBar() 메소드', () => {
    // given
    const car = new Car('pobi');

    test('위치가 0일때 빈문자열 반환', () => {
      // when
      const positionBar = car.getPositionBar();

      // then
      expect(positionBar).toBe('');
    });

    test('위치가 1일때 "-" 반환', () => {
      // given
      car.move(true);

      // when
      const positionBar = car.getPositionBar();

      // then
      expect(positionBar).toBe('-');
    });

    test('위치가 3일때 "---" 반환', () => {
      // given
      car.move(true);
      car.move(true);

      // when
      const positionBar = car.getPositionBar();

      // then
      expect(positionBar).toBe('---');
    });
  });
});
