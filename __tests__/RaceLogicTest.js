import App from "../src/App.js";
import Car from "../src/Car.js";

describe("경주 로직 테스트", () => {
  let app;

  beforeEach(() => {
    app = new App();
  });

  describe("자동차 생성 기능", () => {
    test("자동차 이름 배열로 자동차 객체 배열을 생성한다", () => {
      const carNames = ["pobi", "jun", "woni"];
      
      const cars = app.createCars(carNames);
      
      expect(cars).toHaveLength(3);
      expect(cars[0]).toBeInstanceOf(Car);
      expect(cars[0].getName()).toBe("pobi");
      expect(cars[1].getName()).toBe("jun");
      expect(cars[2].getName()).toBe("woni");
    });

    test("생성된 자동차들의 초기 위치는 0이다", () => {
      const carNames = ["pobi", "jun"];
      
      const cars = app.createCars(carNames);
      
      cars.forEach(car => {
        expect(car.getPosition()).toBe(0);
      });
    });
  });

  describe("우승자 결정 기능", () => {
    test("최대 이동 거리를 찾는다", () => {
      const cars = [
        new Car("pobi"),
        new Car("jun"),
        new Car("woni")
      ];
      cars[0].move();
      cars[0].move();
      cars[0].move();
      cars[1].move();
      cars[2].move();
      cars[2].move();
      
      const maxPosition = app.findMaxPosition(cars);
      
      expect(maxPosition).toBe(3);
    });

    test("최대 거리를 가진 자동차가 한 명일 때 우승자를 찾는다", () => {
      const cars = [
        new Car("pobi"),
        new Car("jun"),
        new Car("woni")
      ];
      cars[0].move();
      cars[0].move();
      cars[1].move();
      
      const winners = app.findWinners(cars);
      
      expect(winners).toHaveLength(1);
      expect(winners[0].getName()).toBe("pobi");
    });

    test("최대 거리를 가진 자동차가 여러 명일 때 모든 우승자를 찾는다", () => {
      const cars = [
        new Car("pobi"),
        new Car("jun"),
        new Car("woni")
      ];
      cars[0].move();
      cars[0].move();
      cars[1].move();
      cars[1].move();
      cars[2].move();
      
      const winners = app.findWinners(cars);
      
      expect(winners).toHaveLength(2);
      expect(winners[0].getName()).toBe("pobi");
      expect(winners[1].getName()).toBe("jun");
    });

    test("모든 자동차가 같은 거리일 때 모두 우승자다", () => {
      const cars = [
        new Car("pobi"),
        new Car("jun"),
        new Car("woni")
      ];
      
      const winners = app.findWinners(cars);
      
      expect(winners).toHaveLength(3);
    });
  });
});
