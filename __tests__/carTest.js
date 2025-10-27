import { createCar, moveCar } from "../src/domain/Car";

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
});
