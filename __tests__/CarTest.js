import Car from '../src/model/Car';

describe('Car 클래스 테스트', () => {
  test('자동차는 이름과 위치 0을 가진다.', () => {
    const car = new Car('pobi');

    expect(car.getCarName()).toBe('pobi');
    expect(car.getSteps()).toBe(0);
  });
  test('자동차는 랜덤 숫자가 4 이상일 때 1만큼 전진한다.', () => {
    const car = new Car('pobi');
    const randomNumber = 4;

    car.playOneGame(randomNumber);

    expect(car.getSteps()).toBe(1);
  });
  test('자동차는 랜덤 숫자가 3 이하일 때 전진하지 않는다.', () => {
    const car = new Car('pobi');
    const randomNumber = 3;

    car.playOneGame(randomNumber);

    expect(car.getSteps()).toBe(0);
  });
});
