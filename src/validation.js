const Validation = {
  /**
   * 자동차 이름에 대한 유효성을 검사합니다.
   * @param {string} input - 사용자가 입력한 원본 문자열
   * @returns {string[]} - 유효성 검사를 통과한 이름 배열
   * @throws {Error} - 유효성 검사 실패 시
   */
  validateCarNames(input) {
    // 1. 쉼표를 기준으로 분리 후, 앞뒤 공백 제거
    const names = input.split(',').map((name) => name.trim());

    // 2. 이름이 공백이거나 없는 경우 검사
    if (names.some((name) => name === '')) {
      throw new Error('[ERROR] 자동차 이름은 공백이 될 수 없습니다.');
    }

    // 3. 이름이 5자를 초과하는 경우 검사
    if (names.some((name) => name.length > 5)) {
      throw new Error('[ERROR] 자동차 이름은 5자 이하여야 합니다.');
    }

    // 4. 이름이 중복된 경우 검사
    const uniqueNames = new Set(names);
    if (uniqueNames.size !== names.length) {
      throw new Error('[ERROR] 자동차 이름은 중복될 수 없습니다.');
    }

    // 5. 모든 검사를 통과하면 이름 배열 반환
    return names;
  },
};

export default Validation;
