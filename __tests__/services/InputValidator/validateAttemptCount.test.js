import { ERROR } from '../../../src/constants';
import InputValidator from '../../../src/services/InputValidator';

describe('InputValidator', () => {
  let inputValidator;

  beforeEach(() => {
    inputValidator = new InputValidator();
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
