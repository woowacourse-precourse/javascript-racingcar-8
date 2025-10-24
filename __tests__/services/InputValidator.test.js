import { ERROR } from '../../src/constants';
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
        /^\[ERROR\]/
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
        /^\[ERROR\]/
      );
    });
  });

  describe('validateAttemptCount', () => {
    // ✅ 정상: 1 이상의 정수 (raw는 이미 trim 완료라고 가정)
    test.each([
      { label: '1', raw: '1' },
      { label: '2', raw: '2' },
      { label: '선행 0 허용', raw: '01' },
    ])('정상 입력: $label', ({ raw }) => {
      expect(() => inputValidator.validateAttemptCount(raw)).not.toThrow();
    });

    // ❌ 양의 정수 아님: 정수 형태(^\d+$)가 아닌 모든 문자열
    // (공백/소수/문자혼합/특수표현/콤마/진법표기/빈문자 등)
    test.each([
      { label: '빈 문자열', raw: '' },
      { label: '문자 포함(앞)', raw: 'a3' },
      { label: '문자 포함(뒤)', raw: '3a' },
      { label: '소수 1.2', raw: '1.2' },
      { label: '시작이 소수점', raw: '.5' },
      { label: '끝이 소수점', raw: '3.' },
      { label: '분수 표기', raw: '1/2' },
      { label: '콤마 포함', raw: '1,000' },
      { label: '16진수 표기', raw: '0x10' },
      { label: 'NaN 문자열', raw: 'NaN' },
    ])('비정상 입력: 숫자가 아닌 경우 - $label', ({ raw }) => {
      expect(() => inputValidator.validateAttemptCount(raw)).toThrow(
        ERROR.ATTEMPTS_NOT_POSITIVE_INTEGER
      );
    });

    // ❌ 0 이하: 정수이지만 양수가 아님
    test.each([
      { label: '0', raw: '0' },
      { label: '음수 -1', raw: '-1' }, // 정규식 ^\d+$ 전제면 애초에 숫자 아님으로 분류됨
      { label: '음수 -2', raw: '-2' }, // 위와 동일
    ])('비정상 입력: 0 이하인 경우 - $label', ({ raw }) => {
      expect(() => inputValidator.validateAttemptCount(raw)).toThrow(
        ERROR.ATTEMPTS_NOT_POSITIVE_INTEGER
      );
    });
  });
});
