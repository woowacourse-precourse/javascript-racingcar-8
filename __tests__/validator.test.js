import {
  validateCarName,
  validateCarNameLength,
  validateDuplicateCarNames,
  validateCarCount,
  validateAttemptCount,
} from '../src/utils/validator.js';
import { ERROR_MESSAGES } from '../src/constants/index.js';

describe('검증 로직', () => {
  describe('이름 검증', () => {
    test('빈값 안됨', () => {
      expect(() => validateCarName('')).toThrow(ERROR_MESSAGES.EMPTY_CAR_NAME);
    });

    test('스페이스만 있어도 안됨', () => {
      expect(() => validateCarName('   ')).toThrow(ERROR_MESSAGES.EMPTY_CAR_NAME);
    });

    test('일반 이름은 OK', () => {
      expect(() => validateCarName('tesla')).not.toThrow();
    });
  });

  describe('이름 길이', () => {
    test.each([
      ['ferrari'],
      ['bmw7series'],
      ['르노삼성자동차'],
    ])('6자 넘으면 에러: %s', (name) => {
      expect(() => validateCarNameLength(name)).toThrow(ERROR_MESSAGES.CAR_NAME_TOO_LONG);
    });

    test.each([
      ['benz'],
      ['audi'],
      ['현대차'],
    ])('5자까지 괜찮음: %s', (name) => {
      expect(() => validateCarNameLength(name)).not.toThrow();
    });
  });

  describe('중복 확인', () => {
    test('같은 이름 두번 안됨', () => {
      expect(() => validateDuplicateCarNames(['bmw', 'audi', 'bmw'])).toThrow(
        ERROR_MESSAGES.DUPLICATE_CAR_NAME
      );
    });

    test('다 다르면 통과', () => {
      expect(() => validateDuplicateCarNames(['bmw', 'audi', 'benz'])).not.toThrow();
    });
  });

  describe('자동차 대수 확인', () => {
    test('자동차 0대 안됨', () => {
      expect(() => validateCarCount([])).toThrow(ERROR_MESSAGES.NO_CARS);
    });

    test('1대 이상이면 OK', () => {
      expect(() => validateCarCount(['car1'])).not.toThrow();
    });
  });

  describe('횟수 검증', () => {
    test.each([
      ['ㅋㅋ'],
      ['3.14is'],
    ])('문자 입력하면 안됨: %s', (input) => {
      expect(() => validateAttemptCount(input)).toThrow(ERROR_MESSAGES.INVALID_ATTEMPT_COUNT);
    });

    test('빈값도 안됨', () => {
      expect(() => validateAttemptCount('')).toThrow();
    });

    test.each([
      ['0'],
      ['-3'],
    ])('음수나 0은 안됨: %s', (input) => {
      expect(() => validateAttemptCount(input)).toThrow(ERROR_MESSAGES.ATTEMPT_COUNT_NOT_POSITIVE);
    });

    test('소수 안됨', () => {
      expect(() => validateAttemptCount('2.8')).toThrow(ERROR_MESSAGES.ATTEMPT_COUNT_NOT_POSITIVE);
    });

    test.each([
      ['3'],
      ['10'],
      ['99'],
    ])('정수만 가능: %s', (input) => {
      expect(() => validateAttemptCount(input)).not.toThrow();
    });
  });
});
