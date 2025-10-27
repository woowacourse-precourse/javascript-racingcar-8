import InputValidator from '../src/validator/InputValidator.js';

describe('InputValidator 클래스 테스트', () => {
  describe('자동차 이름 검증', () => {
    test('빈 이름이 있으면 에러가 발생한다', () => {
      expect(() => {
        InputValidator.validateCarNames(['pobi', '', 'jun']);
      }).toThrow('[ERROR]');
    });

    test('5자를 초과하는 이름이 있으면 에러가 발생한다', () => {
      expect(() => {
        InputValidator.validateCarNames(['pobi', 'longname']);
      }).toThrow('[ERROR]');
    });

    test('중복된 이름이 있으면 에러가 발생한다', () => {
      expect(() => {
        InputValidator.validateCarNames(['pobi', 'woni', 'pobi']);
      }).toThrow('[ERROR]');
    });

    test('자동차 이름이 하나도 없으면 에러가 발생한다', () => {
      expect(() => {
        InputValidator.validateCarNames([]);
      }).toThrow('[ERROR]');
    });

    test('유효한 자동차 이름들은 에러가 발생하지 않는다', () => {
      expect(() => {
        InputValidator.validateCarNames(['pobi', 'woni', 'jun']);
      }).not.toThrow();
    });

    test('1글자 이름도 유효하다', () => {
      expect(() => {
        InputValidator.validateCarNames(['a', 'b', 'c']);
      }).not.toThrow();
    });

    test('5글자 이름은 유효하다', () => {
      expect(() => {
        InputValidator.validateCarNames(['abcde', 'fghij']);
      }).not.toThrow();
    });
  });

  describe('시도 횟수 검증', () => {
    test('음수이면 에러가 발생한다', () => {
      expect(() => {
        InputValidator.validateRounds(-1);
      }).toThrow('[ERROR]');
    });

    test('0이면 에러가 발생한다', () => {
      expect(() => {
        InputValidator.validateRounds(0);
      }).toThrow('[ERROR]');
    });

    test('숫자가 아니면 에러가 발생한다', () => {
      expect(() => {
        InputValidator.validateRounds('abc');
      }).toThrow('[ERROR]');
    });

    test('소수이면 에러가 발생한다', () => {
      expect(() => {
        InputValidator.validateRounds(3.5);
      }).toThrow('[ERROR]');
    });

    test('양의 정수는 유효하다', () => {
      expect(() => {
        InputValidator.validateRounds(5);
      }).not.toThrow();
    });

    test('1도 유효하다', () => {
      expect(() => {
        InputValidator.validateRounds(1);
      }).not.toThrow();
    });
  });
});