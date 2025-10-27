import App from '../src/App';

describe('validateCarCount 메서드 단위 테스트', () => {
  test.each([
    {
      name: '자동차가 2대 이상일 때 통과',
      input: ['pobi', 'woni'],
      shouldThrow: false,
    },
    {
      name: '자동차가 1대일 때 에러',
      input: ['pobi'],
      shouldThrow: true,
    },
    {
      name: '자동차가 없을 때 에러',
      input: [],
      shouldThrow: true,
    },
  ])('$name', ({ input, shouldThrow }) => {
    const app = new App();

    if (shouldThrow) {
      expect(() => app.validateCarCount(input)).toThrow(
        '[ERROR] 자동차가 1대 이하라면 경주가 불가능합니다.'
      );
    } else {
      expect(() => app.validateCarCount(input)).not.toThrow();
    }
  });
});

describe('validateCarNameLengths 메서드 단위 테스트', () => {
  test.each([
    {
      name: '자동차가 이름이 5글자 이하일 때 통과',
      input: ['pobi!', 'woni!'],
      shouldThrow: false,
    },
    {
      name: '자동차가 이름이 5글자 초과일 때 에러',
      input: ['pobi!!', 'woni'],
      shouldThrow: true,
    },
  ])('$name', ({ input, shouldThrow }) => {
    const app = new App();

    if (shouldThrow) {
      expect(() => app.validateCarNameLengths(input)).toThrow(
        '[ERROR] 자동차의 이름은 5글자를 초과할 수 없습니다.'
      );
    } else {
      expect(() => app.validateCarNameLengths(input)).not.toThrow();
    }
  });
});
