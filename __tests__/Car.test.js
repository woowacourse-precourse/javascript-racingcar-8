import Car from '../src/Car.js';
import { Random } from '@woowacourse/mission-utils';

jest.mock('@woowacourse/mission-utils', () => ({
  Random: {
    pickNumberInRange: jest.fn(), // jest.fn()으로 가짜 함수 생성
  },
}));

describe('Car 클래스 테스트', () => {
  // 테스트 케이스 1: 전진하는 경우
  test('무작위 값이 4 이상일 때 전진한다.', () => {
    // 1. 준비 (Given): 무작위 값이 4가 나오도록 "조작"
    Random.pickNumberInRange.mockReturnValue(4);
    
    // 2. 실행 (When): 자동차를 만들고 move() 실행
    const car = new Car('pobi');
    car.move();

    // 3. 검증 (Then): 자동차의 위치가 1이 되었는지 확인
    // 위에서 추가한 getPosition() 함수를 여기서 사용합니다!
    expect(car.getPosition()).toBe(1);
  });

  // 테스트 케이스 2: 멈추는 경우
  test('무작위 값이 3 이하일 때 멈춘다.', () => {
    // 1. 준비 (Given): 무작위 값이 3이 나오도록 "조작"
    Random.pickNumberInRange.mockReturnValue(3);
    
    // 2. 실행 (When): 자동차를 만들고 move() 실행
    const car = new Car('woni');
    car.move();

    // 3. 검증 (Then): 자동차의 위치가 0 (초기값) 그대로인지 확인
    expect(car.getPosition()).toBe(0);
  });
});