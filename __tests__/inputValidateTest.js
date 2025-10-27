import { validateCarName, validateTryCount } from "../src/utils/validator.js";

describe("입력 유효성 검증 테스트", () => {
  describe("validateCarName", () => {
    it("자동차 이름은 영어 소문자/대문자로만 구성되어야 한다.", () => {
      expect(() => validateCarName("pobi")).not.toThrow();
      expect(() => validateCarName("POBI")).not.toThrow();
      expect(() => validateCarName("PoBi")).not.toThrow();
    });

    it("자동차 이름의 길이는 1자 이상 5자 이하여야 한다.", () => {
      expect(() => validateCarName("a")).not.toThrow();
      expect(() => validateCarName("abcde")).not.toThrow();
    });

    it("자동차 이름에 공백이 없어야 한다.", () => {
      expect(() => validateCarName("pobi")).not.toThrow();
      expect(() => validateCarName("POBI")).not.toThrow();
      expect(() => validateCarName("PoBi")).not.toThrow();
    });

    it("자동차 이름에 특수문자가 있는 경우 에러를 발생시킨다.", () => {
      expect(() => validateCarName("pobi!")).toThrow();
      expect(() => validateCarName("@POBI")).toThrow();
      expect(() => validateCarName("Po#Bi")).toThrow();
    });
    it("자동차 이름에 숫자가 있는 경우 에러를 발생시킨다.", () => {
      expect(() => validateCarName("pobi1")).toThrow();
      expect(() => validateCarName("2POBI")).toThrow();
      expect(() => validateCarName("Po3Bi")).toThrow();
    });
    it("자동차 이름에 한글이 있는 경우 에러를 발생시킨다.", () => {
      expect(() => validateCarName("포비")).toThrow();
      expect(() => validateCarName("PO비")).toThrow();
      expect(() => validateCarName("PoBi한")).toThrow();
    });
    it("자동차 이름의 길이가 1자 미만이거나 5자 초과인 경우 에러를 발생시킨다.", () => {
      expect(() => validateCarName("")).toThrow();
      expect(() => validateCarName("abcdef")).toThrow();
    });
    it("자동차 이름에 공백이 포함된 경우 에러를 발생시킨다.", () => {
      expect(() => validateCarName("po bi")).toThrow();
      expect(() => validateCarName(" pobi")).toThrow();
      expect(() => validateCarName("pobi ")).toThrow();
      expect(() => validateCarName(" pobi ")).toThrow();
    });
  });

  describe("validateTryCount", () => {
    it("시도 횟수는 1 이상의 정수이다.", () => {
      expect(() => validateTryCount("1")).not.toThrow();
      expect(() => validateTryCount("10")).not.toThrow();
      expect(() => validateTryCount("100")).not.toThrow();
    });
    it("시도 횟수가 1 미만이거나 정수가 아닌 경우 에러를 발생시킨다.", () => {
      expect(() => validateTryCount("0")).toThrow();
      expect(() => validateTryCount("-5")).toThrow();
      expect(() => validateTryCount("3.5")).toThrow();
    });
    it("시도 횟수에 공백이 포함된 경우 에러를 발생시킨다.", () => {
      expect(() => validateTryCount(" 1")).toThrow();
      expect(() => validateTryCount("1 ")).toThrow();
      expect(() => validateTryCount(" 1 ")).toThrow();
      expect(() => validateTryCount(" 10 ")).toThrow();
    });
  });
});
