import { createCars, getWinners, playRound } from "../src/Racing";

describe("Racing Game", () => {
  test("createCars 함수는 carName과 position을 가진 객체를 반환해야한다. ", () => {
    let cars = "포르쉐,아우디,BMW";
    cars = createCars(cars);
    expect(cars).toHaveLength(3);
    expect(cars).toEqual([
      { name: "포르쉐", position: 0 },
      { name: "아우디", position: 0 },
      { name: "BMW", position: 0 },
    ]);
  });
  test("playRound 함수는 각 자동차의 positiond을 랜덤으로 증가시킨다.", () => {
    let cars = [
      { name: "포르쉐", position: 0 },
      { name: "아우디", position: 0 },
      { name: "BMW", position: 0 },
    ];
    cars = playRound(cars);
    cars.forEach((car) => {
      expect(car.position).toBeGreaterThanOrEqual(0);
      expect(car.position).toBeLessThanOrEqual(1);
    });
  });

  test("getWinners 함수는 가장 멀리간 자동차의 이름을 반환한다.", () => {
    const testCars = [
      { name: "포르쉐", position: 3 },
      { name: "아우디", position: 5 },
      { name: "BMW", position: 5 },
    ];
    const winners = getWinners(testCars);
    expect(winners).toEqual(["아우디", "BMW"]);
  });
});
