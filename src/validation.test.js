import Validation from './validation.js';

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
