import { validateAttemptCount, validateCarName } from "../src/Validation";

describe("Validation", () => {
  test("자동차 이름이 5자 초과일 경우 에러를 던져야 한다.", () => {
    const input = "포르쉐, 람보르기니, 메르세데스벤츠";
    expect(() => validateCarName(input)).toThrow("[ERROR]");
  });

  test("자동차 이름이 5자 이하일 경우 에러를 던지지 않아야 한다.", () => {
    const input = "포르쉐, 아우디, BMW";
    expect(() => validateCarName(input)).not.toThrow();
  });

  test("자동차 이름이 비어있을 경우 에러를 던져야 한다.", () => {
    const input = "";
    expect(() => validateCarName(input)).toThrow("[ERROR]");
  });

  test("자동차 이름이 쉼표로 구분되어 있는지 확인한다.", () => {
    const input = "포르쉐 아우디 BMW";
    expect(() => validateCarName(input)).toThrow("[ERROR]");
  });

  test("시도 횟수가 양의 정수가 아닐 경우 에러를 던져야 한다.", () => {
    const input1 = "-1";
    const input2 = "0";
    const input3 = "3.14";
    const input4 = "abc";
    expect(() => validateAttemptCount(input1)).toThrow("[ERROR]");
    expect(() => validateAttemptCount(input2)).toThrow("[ERROR]");
    expect(() => validateAttemptCount(input3)).toThrow("[ERROR]");
    expect(() => validateAttemptCount(input4)).toThrow("[ERROR]");
  });
  test("시도 횟수가 양의 정수일 경우 에러를 던지지 않아야 한다.", () => {
    const input = "5";
    expect(() => validateAttemptCount(input)).not.toThrow();
  });
});
