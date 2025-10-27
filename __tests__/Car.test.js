import { Random } from "@woowacourse/mission-utils";

import Car from "../src/Car.js";
import { GAME_CONFIG } from "../src/Constants.js";

const mockRandom = (number) => {
  Random.pickNumberInRange = jest.fn();
  Random.pickNumberInRange.mockReturnValue(number);
};

describe("Car 클래스 테스트", () => {
  test("Car 객체는 이름과 0의 position으로 생성된다.", () => {
    const car = new Car("pobi");
    expect(car.name).toBe("pobi");
    expect(car.position).toBe(0);
  });

  test("move 메서드는 랜덤 숫자가 4 이상일 때 position을 1 증가시킨다.", () => {
    const car = new Car("pobi");
    mockRandom(GAME_CONFIG.MOVE_THRESHOLD);
    car.move();
    expect(car.position).toBe(1);
  });

  test("move 메서드는 랜덤 숫자가 4 미만일 때 position을 증가시키지 않는다.", () => {
    const car = new Car("woni");
    mockRandom(GAME_CONFIG.MOVE_THRESHOLD - 1);
    car.move();
    expect(car.position).toBe(0);
  });
});