import RaceEngine from '../../src/services/RaceEngine.js';
import RandomProvider from '../../src/services/RandomProvider.js';

describe('RaceEngine', () => {
  let raceEngine;
  let randSpy;

  beforeEach(() => {
    raceEngine = new RaceEngine();
    randSpy = jest.spyOn(RandomProvider, 'pick0to9');
  });

  afterEach(() => {
    // mock 호출 기록 초기화
    jest.clearAllMocks();

    // spyOn으로 대체된 함수들을 원래 구현으로 복원
    jest.restoreAllMocks();
  });

  describe('shouldAdvance', () => {
    test.each([4, 5, 6, 7, 8, 9])(
      '무작위 값이 %i(이)면 true를 반환한다 (4 이상)',
      (val) => {
        // given
        randSpy.mockReturnValue(val);

        // when
        const result = raceEngine.shouldAdvance();

        // then
        expect(result).toBe(true);
        expect(randSpy).toHaveBeenCalledTimes(1);
      }
    );

    test.each([0, 1, 2, 3])(
      '무작위 값이 %i(이)면 false를 반환한다 (4 미만)',
      (val) => {
        // given
        randSpy.mockReturnValue(val);

        // when
        const result = raceEngine.shouldAdvance();

        // then
        expect(result).toBe(false);
        expect(randSpy).toHaveBeenCalledTimes(1);
      }
    );
  });
});
