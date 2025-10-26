import Car from "../src/Car.js";
import { MissionUtils } from "@woowacourse/mission-utils";

describe("Car 클래스 테스트", () => {
  test("자동차 객체 생성 시 이름과 위치(0)가 초기화된다", () => {
    const car = new Car("pobi");
    
    expect(car.getName()).toBe("pobi");
    expect(car.getPosition()).toBe(0);
  });

  test("move 메서드 호출 시 위치가 1 증가한다", () => {
    const car = new Car("pobi");
    
    car.move();
    
    expect(car.getPosition()).toBe(1);
  });

  test("move 메서드를 여러 번 호출하면 위치가 누적된다", () => {
    const car = new Car("pobi");
    
    car.move();
    car.move();
    car.move();
    
    expect(car.getPosition()).toBe(3);
  });

  test("랜덤 값이 4 이상이면 전진한다", () => {
    const car = new Car("pobi");
    MissionUtils.Random.pickNumberInRange = jest.fn().mockReturnValue(4);
    
    car.attemptMove();
    
    expect(car.getPosition()).toBe(1);
  });

  test("랜덤 값이 4 미만이면 정지한다", () => {
    const car = new Car("pobi");
    MissionUtils.Random.pickNumberInRange = jest.fn().mockReturnValue(3);
    
    car.attemptMove();
    
    expect(car.getPosition()).toBe(0);
  });

  test.each([
    [0, 0],
    [1, 0],
    [2, 0],
    [3, 0],
    [4, 1],
    [5, 1],
    [6, 1],
    [7, 1],
    [8, 1],
    [9, 1],
  ])("랜덤 값이 %i일 때 위치는 %i가 된다", (randomValue, expectedPosition) => {
    const car = new Car("pobi");
    MissionUtils.Random.pickNumberInRange = jest.fn().mockReturnValue(randomValue);
    
    car.attemptMove();
    
    expect(car.getPosition()).toBe(expectedPosition);
  });
});
