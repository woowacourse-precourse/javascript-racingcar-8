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
  /**
   * 시도 횟수 입력에 대한 유효성을 검사합니다.
   * @param {string} input - 사용자가 입력한 시도 횟수 문자열
   * @returns {number} - 유효성 검사를 통과한 시도 횟수 (숫자)
   * @throws {Error} - 유효성 검사 실패 시
   */
  validateTryCount(input) {
    // 1. 숫자로 변환
    const number = Number(input);

    // 2. 유효성 검사
    //    - isNaN(number) : 'abc' 같은 문자열 입력 (NaN)
    //    - !Number.isInteger(number) : '1.5' 같은 소수점 입력
    //    - number <= 0 : 0 또는 음수, 또는 ' ' (공백) 입력 (Number(' ')는 0)
    if (isNaN(number) || !Number.isInteger(number) || number <= 0) {
      throw new Error('[ERROR] 시도 횟수는 0 보다 큰 자연수를 입력해주세요.');
    }

    // 3. 모든 검사를 통과하면 숫자 반환
    return number;
  },
};

export default Validation;
