import App from '../src/App';

describe('splitCars 단위 테스트', () => {
  test.each([
    {
      name: '쉼표로 구분된 이름을 배열로 반환',
      input: 'pobi,woni,jun',
      expected: ['pobi', 'woni', 'jun'],
    },
    {
      name: '입력값 앞뒤 공백 제거하여 배열로 반환',
      input: 'pobi, woni, jun',
      expected: ['pobi', 'woni', 'jun'],
    },
    {
      name: '빈 문자열 제거 후 배열로 반환',
      input: 'pobi,,woni,',
      expected: ['pobi', 'woni'],
    },
  ])('$name', ({ input, expected }) => {
    const app = new App();
    expect(app.splitCars(input)).toEqual(expected);
  });
});
