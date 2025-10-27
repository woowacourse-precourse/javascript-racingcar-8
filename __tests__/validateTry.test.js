import App from '../src/App';

describe('validateTryCount 메서드 단위 테스트', () => {
  test.each([
    {
      name: '입력 값이 200회 이하일 때 통과',
      input: 200,
      shouldThrow: false,
    },
    {
      name: '입력 값이 200회 초과일 때 에러',
      input: 201,
      shouldThrow: true,
    },
  ])('$name', ({ input, shouldThrow }) => {
    const app = new App();

    if (shouldThrow) {
      expect(() => app.validateTryCount(input)).toThrow(
        '[ERROR] 자동차 연료가 부족합니다! 200회 이하로만 시도해주세요.'
      );
    } else {
      expect(() => app.validateTryCount(input)).not.toThrow();
    }
  });
});

describe('validateTryCountIsNumber 메서드 단위 테스트', () => {
  test.each([
    {
      name: '입력 값이 1 이상일 때 통과',
      input: 1,
      shouldThrow: false,
    },
    {
      name: '입력 값이 NaN일 때 에러',
      input: 'abc',
      shouldThrow: true,
    },
    {
      name: '입력 값이 0 이하일 때 에러',
      input: 0,
      shouldThrow: true,
    },
  ])('$name', ({ input, shouldThrow }) => {
    const app = new App();

    if (shouldThrow) {
      expect(() => app.validateTryCountIsNumber(input)).toThrow(
        '[ERROR] 시도 횟수는 1 이상의 숫자로 입력해주세요.'
      );
    } else {
      expect(() => app.validateTryCountIsNumber(input)).not.toThrow();
    }
  });
});
