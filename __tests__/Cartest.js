import Car from '../src/domain/Car.js';

describe('Car 클래스 테스트', () => {
  test('자동차 생성 시 이름이 저장된다', () => {
    const car = new Car('pobi');
    
    expect(car.getName()).toBe('pobi');
  });

  test('자동차 생성 시 초기 위치는 0이다', () => {
    const car = new Car('pobi');
    
    expect(car.getPosition()).toBe(0);
  });

  test('무작위 값이 4 이상이면 전진한다', () => {
    const car = new Car('pobi');
    
    car.move(4);
    expect(car.getPosition()).toBe(1);
    
    car.move(9);
    expect(car.getPosition()).toBe(2);
  });

  test('무작위 값이 4 미만이면 멈춘다', () => {
    const car = new Car('pobi');
    
    car.move(3);
    expect(car.getPosition()).toBe(0);
    
    car.move(0);
    expect(car.getPosition()).toBe(0);
  });

  test('여러 번 이동 시 위치가 누적된다', () => {
    const car = new Car('pobi');
    
    car.move(4);
    car.move(5);
    car.move(3);
    car.move(6);
    
    expect(car.getPosition()).toBe(3);
  });
});