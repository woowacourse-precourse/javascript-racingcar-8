import Car from "../src/Car.js";
import { createCars } from "../src/App.js";
import { MissionUtils } from "@woowacourse/mission-utils";

const mockQuestions = (inputs) => {
  MissionUtils.Console.readLineAsync = jest.fn();

  MissionUtils.Console.readLineAsync.mockImplementation(() => {
    const input = inputs.shift();
    return Promise.resolve(input);
  });
};

const getLogSpy = () => {
  const logSpy = jest.spyOn(MissionUtils.Console, "print");
  logSpy.mockClear();
  return logSpy;
};

describe("Car 클래스 테스트", () => {
  test("자동차 객체가 주어진 이름으로 생성된다. (초기 distance = 0)", () => {
    // given
    const car = new Car("pobi");

    // then
    expect(car.name).toBe("pobi");
    expect(car.distance).toBe(0);
  });

  test("랜덤 값이 기준(4) 이상이면 전진한다.", () => {
    // given
    const car = new Car("pobi");
    const randomValue = 4;

    // when
    car.move(randomValue);
    const status = car.getStatus();

    // then
    expect(status).toBe("pobi : -");
  });

  test("랜덤 값이 기준(4) 미만이면 전진하지 않는다.", () => {
    // given
    const car = new Car("pobi");
    const randomValue = 3;

    // when
    car.move(randomValue);
    const status = car.getStatus();

    // then
    expect(status).toBe("pobi : ");
  });

  test("현재 상태를 '이름: 거리'의 문자열로 반환한다.", () => {
    // given
    const car = new Car("pobi");
    car.distance = 2;

    // when
    const status = car.getStatus();

    // then
    expect(status).toBe("pobi : --");
  });
});

/**
 * 자동차 이름 목록을 각각의 Car 인스턴스로 생성 후 배열로 관리한다.
 */
describe("Car 인스턴스 배열 테스트", () => {
  test("자동차 이름 목록이 주어지면, 각각을 Car 인스턴스로 생성하여 배열을 반환한다.", () => {
    // given
    const uniqueCarNamesArray = ["pobi", "jun", "po"];

    // when
    const result = createCars(uniqueCarNamesArray);

    // then
    expect(result).toHaveLength(3); // 반환받은 인스턴스 배열의 길이가 이름 배열 길이와 같아야 한다.

    result.forEach((car, index) => {
      expect(car).toBeInstanceOf(Car);
      expect(car.getStatus()).toBe(`${uniqueCarNamesArray[index]} : `);
    });
  });
});
