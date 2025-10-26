export default class InputParser {
  static parseCarNames(input) {
    return input
      .split(',')
      .map((name) => name.trim())
      .filter((name) => name.length > 0);
  }

  static parseAttemptCount(input) {
    const count = Number(input);
    if (Number.isNaN(count)) {
      throw new Error('[ERROR] 시도 횟수는 숫자여야 합니다.');
    }
    return count;
  }
}
