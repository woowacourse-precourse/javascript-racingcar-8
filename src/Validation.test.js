import Validation from './Validation.js';

describe('자동차 이름 유효성 검사', () => {
  // TC01. 성공 케이스
  test('유효한 이름이 입력되면 이름 배열을 반환한다.', () => {
    const input = 'pobi,woni,jun';
    const inputWithSpace = 'pobi, woni';

    expect(Validation.validateCarNames(input)).toEqual(['pobi', 'woni', 'jun']);
    expect(Validation.validateCarNames(inputWithSpace)).toEqual(['pobi', 'woni']);
  });

  // TC02. 5자 초과
  test('이름이 5자 초과하면 에러를 발생시킨다.', () => {
    const input = 'pobi,woni,longname';

    expect(() => Validation.validateCarNames(input)).toThrow('[ERROR] 자동차 이름은 5자 이하여야 합니다.');
  });

  // TC03. 공백
  test('이름이 공백이거나 없는 경우 에러를 발생시킨다.', () => {
    const inputEmpty = '';
    const inputDoubleComma = 'pobi,,jun';
    const inputLeadingComma = ',pobi,jun';
    const inputTrailingComma = 'pobi,jun,';

    expect(() => Validation.validateCarNames(inputEmpty)).toThrow('[ERROR] 자동차 이름은 공백이 될 수 없습니다.');
    expect(() => Validation.validateCarNames(inputDoubleComma)).toThrow('[ERROR] 자동차 이름은 공백이 될 수 없습니다.');
    expect(() => Validation.validateCarNames(inputLeadingComma)).toThrow(
      '[ERROR] 자동차 이름은 공백이 될 수 없습니다.',
    );
    expect(() => Validation.validateCarNames(inputTrailingComma)).toThrow(
      '[ERROR] 자동차 이름은 공백이 될 수 없습니다.',
    );
  });

  // TC04. 중복
  test('이름이 중복된 경우 에러를 발생시킨다.', () => {
    const input = 'pobi,woni,pobi';

    expect(() => Validation.validateCarNames(input)).toThrow('[ERROR] 자동차 이름은 중복될 수 없습니다.');
  });
});

describe('시도 횟수 유효성 검사', () => {
  // TC01. 성공 케이스
  test('유효한 숫자(자연수)가 입력되면, 해당 숫자를 반환한다.', () => {
    const input = '5';
    expect(Validation.validateTryCount(input)).toBe(5);
  });

  // TC02. 숫자가 아닌 경우
  test('숫자가 아닌 값이 입력되면 에러를 발생시킨다.', () => {
    const input = 'abc';
    expect(() => Validation.validateTryCount(input)).toThrow('[ERROR] 시도 횟수는 0 보다 큰 자연수를 입력해주세요.');
  });

  // TC03. 0 또는 음수인 경우
  test('0 또는 음수가 입력되면 에러를 발생시킨다.', () => {
    const inputZero = '0';
    const inputNegative = '-1';

    expect(() => Validation.validateTryCount(inputZero)).toThrow(
      '[ERROR] 시도 횟수는 0 보다 큰 자연수를 입력해주세요.',
    );
    expect(() => Validation.validateTryCount(inputNegative)).toThrow(
      '[ERROR] 시도 횟수는 0 보다 큰 자연수를 입력해주세요.',
    );
  });

  // TC04. 소수인 경우
  test('소수가 입력되면 에러를 발생시킨다.', () => {
    const input = '1.5';
    expect(() => Validation.validateTryCount(input)).toThrow('[ERROR] 시도 횟수는 0 보다 큰 자연수를 입력해주세요.');
  });

  // TC05. 공백인 경우
  test('공백 또는 빈 문자열이 입력되면 에러를 발생시킨다.', () => {
    const inputEmpty = '';
    const inputSpace = ' ';

    expect(() => Validation.validateTryCount(inputEmpty)).toThrow(
      '[ERROR] 시도 횟수는 0 보다 큰 자연수를 입력해주세요.',
    );
    expect(() => Validation.validateTryCount(inputSpace)).toThrow(
      '[ERROR] 시도 횟수는 0 보다 큰 자연수를 입력해주세요.',
    );
  });
});
