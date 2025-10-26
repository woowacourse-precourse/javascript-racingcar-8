import App from "../src/App.js";

describe("입력 검증 테스트", () => {
  let app;

  beforeEach(() => {
    app = new App();
  });

  describe("자동차 이름 검증", () => {
    test("빈 값을 입력하면 에러가 발생한다", () => {
      expect(() => app.validateCarNames("")).toThrow("[ERROR]");
    });

    test("빈 이름이 포함되면 에러가 발생한다", () => {
      expect(() => app.validateCarNames("pobi,,jun")).toThrow("[ERROR]");
    });

    test("시작이 쉼표이면 에러가 발생한다", () => {
      expect(() => app.validateCarNames(",pobi,jun")).toThrow("[ERROR]");
    });

    test("끝이 쉼표이면 에러가 발생한다", () => {
      expect(() => app.validateCarNames("pobi,jun,")).toThrow("[ERROR]");
    });

    test("5자를 초과하는 이름이 있으면 에러가 발생한다", () => {
      expect(() => app.validateCarNames("pobi,javaji")).toThrow("[ERROR]");
    });

    test("중복된 이름이 있으면 에러가 발생한다", () => {
      expect(() => app.validateCarNames("pobi,jun,pobi")).toThrow("[ERROR]");
    });

    test("정상적인 입력은 이름 배열을 반환한다", () => {
      const result = app.validateCarNames("pobi,jun,woni");
      
      expect(result).toEqual(["pobi", "jun", "woni"]);
    });

    test("공백이 포함된 입력은 trim 처리된다", () => {
      const result = app.validateCarNames(" pobi , jun , woni ");
      
      expect(result).toEqual(["pobi", "jun", "woni"]);
    });
  });

  describe("시도 횟수 검증", () => {
    test("빈 값을 입력하면 에러가 발생한다", () => {
      expect(() => app.validateAttempts("")).toThrow("[ERROR]");
    });

    test("숫자가 아닌 값을 입력하면 에러가 발생한다", () => {
      expect(() => app.validateAttempts("abc")).toThrow("[ERROR]");
    });

    test("0을 입력하면 에러가 발생한다", () => {
      expect(() => app.validateAttempts("0")).toThrow("[ERROR]");
    });

    test("음수를 입력하면 에러가 발생한다", () => {
      expect(() => app.validateAttempts("-1")).toThrow("[ERROR]");
    });

    test("소수를 입력하면 에러가 발생한다", () => {
      expect(() => app.validateAttempts("1.5")).toThrow("[ERROR]");
    });

    test("정상적인 숫자를 입력하면 숫자를 반환한다", () => {
      const result = app.validateAttempts("5");
      
      expect(result).toBe(5);
    });

    test("공백이 포함된 숫자는 trim 처리된다", () => {
      const result = app.validateAttempts(" 5 ");
      
      expect(result).toBe(5);
    });
  });
});
