import Car from '../src/models/Car.js';

describe('Car', () => {
  test('이름 확인', () => {
    const car = new Car('sonic');
    expect(car.getName()).toBe('sonic');
  });

  test('처음엔 제자리', () => {
    const car = new Car('mario');
    expect(car.getPosition()).toBe(0);
  });

  test('한 칸 전진', () => {
    const car = new Car('luigi');
    car.move();
    expect(car.getPosition()).toBe(1);
  });

  test.each([
    [2, 2],
    [4, 4],
    [7, 7],
  ])('%i번 움직이면 위치 %i', (count, position) => {
    const car = new Car('toad');
    for (let i = 0; i < count; i += 1) {
      car.move();
    }
    expect(car.getPosition()).toBe(position);
  });
});
