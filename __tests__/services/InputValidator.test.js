import InputValidator from '../../src/services/InputValidator';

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

    test('자동차 이름이 공백인 경우 [ERROR]로 시작하는 에러를 던진다', () => {
      expect(() => inputValidator.validateEachCarName('')).toThrow(
        /^\[ERROR\]/
      );
    });

    test(`자동차 이름이 공백만으로 되어있는 경우('   ') [ERROR]로 시작하는 에러를 던진다.`, () => {
      expect(() => inputValidator.validateEachCarName('   ')).toThrow(
        /^\[ERROR\]/
      );
    });

    test('자동차 이름이 5글자 초과인 경우 [ERROR]로 시작하는 에러를 던진다.', () => {
      expect(() => inputValidator.validateEachCarName('ABCDEF')).toThrow(
        /^\[ERROR\]/
      );
    });
  });

  describe('validateCarNames', () => {
    test.each([
      { label: '기본 케이스', carNames: ['pobi', 'woni', 'jun'] },
      { label: '최소 입력', carNames: ['pobi'] },
      { label: '가운데 공백 포함', carNames: ['po bi', 'w oni', 'ju n'] },
      { label: '경계값(5글자 포함)', carNames: ['ABCDE', 'EEEEE'] },
    ])('정상 입력: $label - "$nameInput"', ({ carNames }) => {
      expect(() => inputValidator.validateCarNames(carNames)).not.toThrow();
    });

    test.each([
      { label: '첫번째 이름이 빈값', carNames: ['', 'woni', 'jun'] },
      { label: '중간 이름이 빈값', carNames: ['pobi', '', 'jun'] },
      { label: '마지막 이름이 빈값', carNames: ['pobi', 'woni', ''] },
      { label: '모든 이름이 빈값', carNames: ['', '', ''] },
    ])('비정상 입력(빈값 관련): $label - "$nameInput"', ({ carNames }) => {
      expect(() => inputValidator.validateCarNames(carNames)).toThrow(
        /^\[ERROR]/
      );
    });

    test.each([
      { label: '6글자인 이름포함', carNames: ['pobi', 'javaji'] }, // javaji = 6
      {
        label: '공백 포함해서 6글자인 이름포함',
        carNames: ['ab c d', 'zzzzz'],
      }, // 'ab c d' 길이 6
    ])('비정상 입력(길이 초과): $label - "$nameInput"', ({ carNames }) => {
      expect(() => inputValidator.validateCarNames(carNames)).toThrow(
        /^\[ERROR]/
      );
    });
  });
});
