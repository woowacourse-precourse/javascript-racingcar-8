class Validator {
  static validateCarNames(names) {
    if (!names || names.length === 0) {
      throw new Error("[ERROR] 자동차 이름을 입력해야 합니다.");
    }
    names.forEach((name) => {
      if (name.length === 0 || name.length > 5) {
        throw new Error("[ERROR] 자동차 이름은 1~5자여야 합니다.");
      }
    });
  }

  static validateTryCount(value) {
    if (isNaN(value) || Number(value) <= 0) {
      throw new Error("[ERROR] 시도 횟수는 1 이상의 숫자여야 합니다.");
    }
  }
}

export default Validator;