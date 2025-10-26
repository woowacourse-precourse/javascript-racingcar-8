import ErrorMessages from '../constant/Error.js';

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
      throw new Error(ErrorMessages.NOT_A_NUMBER);
    }
    return count;
  }
}
