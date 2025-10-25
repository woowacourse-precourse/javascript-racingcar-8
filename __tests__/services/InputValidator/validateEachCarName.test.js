import { ERROR } from '../../../src/constants';
import InputValidator from '../../../src/services/InputValidator';

describe('InputValidator', () => {
  let inputValidator;

  beforeEach(() => {
    inputValidator = new InputValidator();
  });

  describe('validateEachCarName', () => {
    test.each([
      { label: '1글자', name: 'A' },
      { label: '2글자', name: 'AB' },
      { label: '3글자', name: 'ABC' },
      { label: '4글자', name: 'ABCD' },
      { label: '경계값 5글자', name: 'ABCDE' },
    ])('정상 입력: $label - "$name"', ({ name }) => {
      expect(() => inputValidator.validateEachCarName(name)).not.toThrow();
    });

    test('자동차 이름이 공백인 경우 ERROR.EMPTY_NAME을 에러 메시지로 갖는 에러를 던진다', () => {
      expect(() => inputValidator.validateEachCarName('')).toThrow(
        ERROR.EMPTY_NAME
      );
    });

    test(`자동차 이름이 공백만으로 되어있는 경우('   ') ERROR.EMPTY_NAME을 에러 메시지로 갖는 에러를 던진다.`, () => {
      expect(() => inputValidator.validateEachCarName('   ')).toThrow(
        ERROR.EMPTY_NAME
      );
    });

    test('자동차 이름이 5글자 초과인 경우 ERROR.LONG_NAME()을 에러 메시지로 갖는 에러를 던진다.', () => {
      expect(() => inputValidator.validateEachCarName('ABCDEF')).toThrow(
        ERROR.LONG_NAME()
      );
    });
  });
});
