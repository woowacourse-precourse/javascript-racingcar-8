import {ERROR_MESSAGES} from '../src/constants/gameConstants.js';
import InputValidator from '../src/validator/inputValidator.js';

describe('InputValidator 클래스 테스트', () => {
  describe('자동차 이름 검증', () => {
    test('유효한 자동차 이름을 검증하고 배열로 반환한다', () => {
      const input = 'pobi,woni,jun';

      const result = InputValidator.validateCarNames(input);

      expect(result).toEqual(['pobi', 'woni', 'jun']);
    });

    test('공백이 포함된 이름을 trim하여 반환한다', () => {
      const input = ' pobi , woni , jun ';

      const result = InputValidator.validateCarNames(input);

      expect(result).toEqual(['pobi', 'woni', 'jun']);
    });

    test('빈 문자열 입력 시 에러를 발생시킨다', () => {
      const input = '';

      expect(() => InputValidator.validateCarNames(input))
          .toThrow(ERROR_MESSAGES.EMPTY_CAR_NAME);
    });

    test('공백만 입력 시 에러를 발생시킨다', () => {
      const input = '   ';

      expect(() => InputValidator.validateCarNames(input))
          .toThrow(ERROR_MESSAGES.EMPTY_CAR_NAME);
    });

    test('이름 중 빈 값이 있으면 에러를 발생시킨다', () => {
      const input = 'pobi,,jun';

      expect(() => InputValidator.validateCarNames(input))
          .toThrow(ERROR_MESSAGES.EMPTY_CAR_NAME);
    });

    test('5자를 초과하는 이름이 있으면 에러를 발생시킨다', () => {
      const input = 'pobi,verylongname,jun';

      expect(() => InputValidator.validateCarNames(input))
          .toThrow(ERROR_MESSAGES.INVALID_CAR_NAME_LENGTH);
    });

    test('5자 이름은 유효하다', () => {
      const input = 'pobi,abcde';

      const result = InputValidator.validateCarNames(input);

      expect(result).toEqual(['pobi', 'abcde']);
    });

    test('이름이 중복되면 에러를 발생시킨다', () => {
      const input = 'pobi,woni,pobi';
      expect(() => InputValidator.validateCarNames(input))
          .toThrow(ERROR_MESSAGES.DUPLICATE_CAR_NAME);
    });
  });
});
