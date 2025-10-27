import App from '../src/App';

describe('calculateWinner 단위 테스트', () => {
  test.each([
    {
      name: '단독 우승자',
      input: { pobi: '----', woni: '---', jun: '--' },
      expected: ['pobi'],
    },
    {
      name: '공동 우승자',
      input: { pobi: '----', woni: '----', jun: '---' },
      expected: ['pobi', 'woni'],
    },
    {
      name: '모두 공동 우승자',
      input: { pobi: '----', woni: '----', jun: '----' },
      expected: ['pobi', 'woni', 'jun'],
    },
  ])('$name', ({ input, expected }) => {
    const app = new App();
    app.cars = input;
    const result = app.calculateWinner();
    expect(result).toEqual(expected);
  });
});
