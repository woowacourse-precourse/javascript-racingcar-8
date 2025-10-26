import { MissionUtils } from '@woowacourse/mission-utils';
import Car from '../src/Car';
import { MOVE_THRESHOLD, RANDOM_MIN, RANDOM_MAX } from '../src/Constants';

const mockRandoms = (numbers) => {
  MissionUtils.Random.pickNumberInRange = jest.fn();

  numbers.reduce((acc, number) => {
    return acc.mockReturnValueOnce(number);
  }, MissionUtils.Random.pickNumberInRange);
};

describe('Car 클래스 테스트', () => {

  test('생성자: name과 0의 position으로 Car 인스턴스를 생성한다.', () => {
    // given
    const carName = 'pobi';

    // when
    const car = new Car(carName);

    // then
    expect(car.name).toBe(carName);
    expect(car.position).toBe(0);
  });

  test('move: 랜덤 값이 4 (MOVE_THRESHOLD) 이상일 경우 position이 1 증가한다.', () => {
    // given
    const MOVING_FORWARD = MOVE_THRESHOLD;
    mockRandoms([MOVING_FORWARD]);
    const car = new Car('pobi');

    // when
    car.move();

    // then
    expect(car.position).toBe(1);
    expect(MissionUtils.Random.pickNumberInRange).toHaveBeenCalledWith(
      RANDOM_MIN,
      RANDOM_MAX
    );
  });

  test('move: 랜덤 값이 4 (MOVE_THRESHOLD) 미만일 경우 position이 증가하지 않는다.', () => {
    // given
    const STOP = MOVE_THRESHOLD - 1;
    mockRandoms([STOP]);
    const car = new Car('woni');

    // when
    car.move();

    // then
    expect(car.position).toBe(0);
    expect(MissionUtils.Random.pickNumberInRange).toHaveBeenCalledWith(
      RANDOM_MIN,
      RANDOM_MAX
    );
  });

  test('move: move를 여러 번 호출 시 누적된 position을 올바르게 계산한다.', () => {
    // given
    const MOVING_FORWARD = 4;
    const STOP = 3;

    mockRandoms([MOVING_FORWARD, STOP, RANDOM_MAX]);
    const car = new Car('jun');

    // when
    car.move();
    car.move();
    car.move();

    // then
    expect(car.position).toBe(2);
  });
});
