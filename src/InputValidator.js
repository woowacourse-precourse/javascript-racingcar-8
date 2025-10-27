class InputValidator {
  static validateOriginalCarNamesInput(input) {
    if (!input || input.trim() === "") {
      throw new Error("[ERROR] 자동차 이름을 입력해주세요.");
    }
    return input;
  }

  static validateCarNameAfterParsed(nameList) {
    for (const name of nameList) {
      if (name === "") throw new Error("[ERROR] 자동차 이름은 빈 문자열일 수 없습니다. ex)'' ");
      if (name.length > 5) throw new Error("[ERROR] 자동차 이름은 5자 이하만 가능합니다.");
    }
    return nameList;
  }

  static validateRounds(round) {
    if (typeof round !== "number") {
      throw new Error("[ERROR] 시도 횟수는 숫자여야 합니다.");
    }

    if (Number.isNaN(round)) {
      throw new Error("[ERROR] 시도 횟수는 숫자여야 합니다.");
    }

    if (round < 1 || !Number.isInteger(round)) {
      throw new Error("[ERROR] 시도 횟수는 양수여야 합니다.");
    }

    return round;
  }
}

export default InputValidator;
