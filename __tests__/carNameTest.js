import App from "../src/App.js";

describe("자동차 이름 입력값 검증 테스트", () => {
  describe("구분자 테스트", () => {
    test("입력값을 구분자(,)로 나눔", () => {
      //given
      const app = new App();
      const DEFAULT_STRING = "dog,cat,tutle";
      const EXPECTED = ["dog", "cat", "tutle"];
      //when
      const RESULT = app.parseInput(DEFAULT_STRING);
      //then
      expect(RESULT).toEqual(EXPECTED);
    });
  });

  describe("정규식 테스트", () => {
    test("자동차 이름은 숫자, 영문만 허용함", () => {
      //given
      const app = new App();
      const NAME_REGEX = /^[0-9a-zA-Z,]+$/;
      const VALID_REGEX_INPUT = "cat1,cat2,dog";
      // when
      const VALID_INPUT_RESULT = app.vaildateNamePattern(VALID_REGEX_INPUT);
      // then
      expect(VALID_INPUT_RESULT).toMatch(NAME_REGEX);
    });

    test("올바르지 않은 정규식은 에러", () => {
      const app = new App();
      // given
      const INVALID_REGEX_INPUT = "cat@고양이/dog";
      //when
      const INVALID_RESULT = () => app.vaildateNamePattern(INVALID_REGEX_INPUT);
      //then
      expect(INVALID_RESULT).toThrow("ERROR");
    });
  });

  describe("입력값 중복 테스트", () => {
    test("중복 없는 입력은 통과", () => {
      // given
      const app = new App();
      const UNIQUE_NAMES = ["cat", "dog", "tutle"];
      // when
      const UNIQUE_NAMES_RESULT = app.validateNameDuplicate(UNIQUE_NAMES);
      // then
      expect(UNIQUE_NAMES_RESULT).toBe(UNIQUE_NAMES);
    });

    test("중복된 자동차 이름은 에러", () => {
      //given
      const app = new App();
      const DUPLICATE_NAME = ["cat", "dog", "cat"];
      //when, then
      const DUPLICATE_NAME_RESULT = () =>
        app.validateNameDuplicate(DUPLICATE_NAME);
      expect(DUPLICATE_NAME_RESULT).toThrow("[ERROR]");
    });
  });
});
