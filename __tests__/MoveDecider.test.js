import MoveDecider from '../src/utils/MoveDecider.js';

describe('MoveDecider', () => {
  test('난수가 4 이상이면 true 반환', () => {
    const decider = new MoveDecider(() => 4);
    expect(decider.shouldMove()).toBe(true);
  });

  test('난수가 3 이하이면 false 반환', () => {
    const decider = new MoveDecider(() => 3);
    expect(decider.shouldMove()).toBe(false);
  });
});
