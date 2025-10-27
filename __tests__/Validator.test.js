import Validator from '../src/utils/Validator.js';
import ErrorMessages from '../src/constant/Error.js';
import Car from '../src/models/Car.js';

describe('Validator', () => {
  describe('자동차 이름 검증', () => {
    test.each([
      [[]],
      [['']], 
      [['   ']],
    ])('빈 이름 목록 혹은 공백 입력 시 예외 발생', (input) => {
      expect(() => Validator.validateCarNames(input)).toThrow(ErrorMessages.INVALID_CAR_NAME_FORMAT);
    });

    test.each([
      [['pobi', 'cronggg']],
      [['abcdef']],
    ])('이름이 5자를 초과하면 예외 발생', (input) => {
      expect(() => Validator.validateCarNames(input)).toThrow(ErrorMessages.LONG_CAR_NAME);
    });

    test('유효한 이름 입력 시 통과', () => {
      expect(() => Validator.validateCarNames(['pobi', 'crong'])).not.toThrow();
    });
  });

  describe('시도 횟수 검증', () => {
    test.each([1.5, 'a', NaN])(
      '유효하지 않은 시도 횟수 "%s"는 예외 발생',
      (input) => {
        expect(() => Validator.validateAttemptCount(input)).toThrow(
      ErrorMessages.NOT_AN_INTEGER
    );
  });

    test.each([
    [0],
    [-1],
  ])('1 미만의 시도 횟수 "%s"는 예외 발생', (input) => {
    expect(() => Validator.validateAttemptCount(input)).toThrow(
      ErrorMessages.INVALID_ATTEMPT_COUNT,
    );
  });
});
});
