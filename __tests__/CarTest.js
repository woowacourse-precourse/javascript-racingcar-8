import Car from "../src/Car.js";

describe("Car", () => {
  describe("자동차 생성", () => {
    test("이름과 초기 위치 확인", () => {
      const car = new Car("CName");
      expect(car.getCarName()).toBe("CName");
      expect(car.getDashCount()).toBe(0);
    });
  });

  describe("전진 조건", () => {
    test.each([
      [4, 1],
      [5, 1],
      [6, 1],
      [9, 1],
    ])("4 이상(%s)이면 전진", (randomValue, expectedCount) => {
      const car = new Car("CName");
      car.attemptMove(randomValue);
      expect(car.getDashCount()).toBe(expectedCount);
    });

    test.each([
      [0, 0],
      [1, 0],
      [2, 0],
      [3, 0],
    ])("3 이하(%s)면 정지", (randomValue, expectedCount) => {
      const car = new Car("CName");
      car.attemptMove(randomValue);
      expect(car.getDashCount()).toBe(expectedCount);
    });
  });

  describe("여러 번 이동", () => {
    test("전진과 정지 반복", () => {
      const car = new Car("CName");
      car.attemptMove(4);
      car.attemptMove(3);
      car.attemptMove(5);
      car.attemptMove(2);
      car.attemptMove(9);
      expect(car.getDashCount()).toBe(3);
    });
  });

  describe("상태 출력", () => {
    test.each([
      [0, "CName : "],
      [1, "CName : -"],
      [2, "CName : --"],
      [5, "CName : -----"],
    ])("전진 횟수(%s)에 따른 출력 형식", (count, expected) => {
      const car = new Car("CName");
      for (let i = 0; i < count; i++) {
        car.attemptMove(4);
      }
      expect(car.getStatus()).toBe(expected);
    });
  });
});
