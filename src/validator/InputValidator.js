class InputValidator {
  static validateCarNames(names) {
    this.#validateNotEmpty(names);
    this.#validateNameLength(names);
    this.#validateNoDuplicate(names);
  }

  static #validateNotEmpty(names) {
    if (names.length === 0) {
      throw new Error('[ERROR] 자동차 이름은 최소 1개 이상 입력해야 합니다.');
    }

    if (names.some(name => name.trim() === '')) {
      throw new Error('[ERROR] 자동차 이름은 빈 값일 수 없습니다.');
    }
  }

  static #validateNameLength(names) {
    if (names.some(name => name.length > 5)) {
      throw new Error('[ERROR] 자동차 이름은 5자 이하만 가능합니다.');
    }
  }

  static #validateNoDuplicate(names) {
    const uniqueNames = new Set(names);
    if (uniqueNames.size !== names.length) {
      throw new Error('[ERROR] 자동차 이름은 중복될 수 없습니다.');
    }
  }

  static validateRounds(rounds) {
    this.#validateIsNumber(rounds);
    this.#validateIsPositiveInteger(rounds);
  }

  static #validateIsNumber(rounds) {
    if (typeof rounds !== 'number' || Number.isNaN(rounds)) {
      throw new Error('[ERROR] 시도 횟수는 숫자여야 합니다.');
    }
  }

  static #validateIsPositiveInteger(rounds) {
    if (!Number.isInteger(rounds)) {
      throw new Error('[ERROR] 시도 횟수는 정수여야 합니다.');
    }

    if (rounds <= 0) {
      throw new Error('[ERROR] 시도 횟수는 1 이상의 숫자여야 합니다.');
    }
  }
}

export default InputValidator;