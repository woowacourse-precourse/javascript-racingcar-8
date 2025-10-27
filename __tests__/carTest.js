import { checkCanMove, createCar, moveCar } from "../src/domain/Car";

describe("carTest", () => {
  describe("createCar 함수", () => {
    it("이름과 초기 위치를 가진 자동차 객체를 생성한다", () => {
      const carName = "donut";
      const car = createCar(carName);

      expect(car).toEqual({
        name: carName,
        position: 0,
      });
    });
  });

  describe("moveCar 함수", () => {
    it("실행시 자동차의 위치를 1 증가시킨 새로운 자동차 객체를 반환한다", () => {
      const testCar = createCar("donut");
      const movedCar = moveCar(testCar);

      expect(movedCar).toEqual({
        name: "donut",
        position: 1,
      });
    });
  });

  describe("checkCanMove 함수", () => {
    it("4 이상인 경우 true를 반환한다", () => {
      expect(checkCanMove(4)).toBe(true);
      expect(checkCanMove(7)).toBe(true);
      expect(checkCanMove(9)).toBe(true);
    });

    it("4 미만인 경우 false를 반환한다", () => {
      expect(checkCanMove(0)).toBe(false);
      expect(checkCanMove(2)).toBe(false);
      expect(checkCanMove(3)).toBe(false);
    });
  });
});
