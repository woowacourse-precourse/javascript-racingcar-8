import ParsingService from '../../src/services/ParsingService.js';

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
      const result = parsingService.parseAttemptCount(input);
      expect(result).toEqual(expected);
    });
  });

  describe('parseCarNames', () => {
    test.each([
      { label: '자동차 이름이 한 개', input: 'A', expected: ['A'] },
      { label: '자동차 이름이 두 개', input: 'A,B', expected: ['A', 'B'] },
      {
        label: '자동차 이름이 세 개',
        input: 'A,B,C',
        expected: ['A', 'B', 'C'],
      },
      { label: '공백만 입력 시', input: ' ', expected: [''] },
      { label: '빈 문자열 입력 시', input: '', expected: [''] },
      {
        label: '자동차 이름 중 빈 문자열이 있음',
        input: 'A,,C',
        expected: ['A', '', 'C'],
      },
      {
        label: '자동차 이름 중 빈 공백이 있음',
        input: 'A, ,C',
        expected: ['A', '', 'C'],
      },
      {
        label: '모든 자동차 이름이 빈 문자열',
        input: ',,',
        expected: ['', '', ''],
      },
      {
        label: '모든 자동차 이름이 공백',
        input: ' , , ',
        expected: ['', '', ''],
      },
      {
        label: '각 이름 앞뒤 공백 포함',
        input: ' A , B , C ',
        expected: ['A', 'B', 'C'],
      },
      {
        label: '콤마 뒤에만 공백 있음',
        input: 'A, B, C',
        expected: ['A', 'B', 'C'],
      },
    ])('문자열 파싱 결과 검증: $label', ({ input, expected }) => {
      const result = parsingService.parseCarNames(input);
      expect(result).toEqual(expected);
    });
  });
});
