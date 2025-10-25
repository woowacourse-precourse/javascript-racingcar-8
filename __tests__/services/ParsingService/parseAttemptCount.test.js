import ParsingService from '../../../src/services/ParsingService.js';

describe('ParsingService', () => {
  let parsingService;

  beforeEach(() => {
    parsingService = new ParsingService();
  });

  describe('parseAttemptCount', () => {
    test.each([
      { label: '앞 공백 제거', input: '  AB', expected: 'AB' },
      { label: '뒤 공백 제거', input: 'AB  ', expected: 'AB' },
      { label: '양쪽 공백 제거', input: '  AB  ', expected: 'AB' },
      { label: '공백만 입력 시', input: '   ', expected: '' },
      { label: '빈 문자열 입력 시', input: '', expected: '' },
    ])('공백 제거 동작 검증: $label', ({ input, expected }) => {
      // given
      // when
      const result = parsingService.parseAttemptCount(input);

      // then
      expect(result).toEqual(expected);
    });
  });
});
