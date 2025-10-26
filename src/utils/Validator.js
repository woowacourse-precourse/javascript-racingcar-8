export default class Validator {
  static validateCarNames(names) {
    if (!Array.isArray(names) || names.length === 0) {
      throw new Error('[ERROR] 최소 한 개 이상의 자동차 이름이 필요합니다.');
    }
  }

  static validateAttemptCount(count) {
    if (!Number.isInteger(count)) {
      throw new Error('[ERROR] 시도 횟수는 정수여야 합니다.');
    }

    if (count < 1) {
      throw new Error('[ERROR] 시도 횟수는 1 이상이어야 합니다.');
    }
  }
}
