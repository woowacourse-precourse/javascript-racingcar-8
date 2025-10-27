import { Console } from '@woowacourse/mission-utils';
import InputView from '../../src/views/InputView';

describe('InputView 테스트', () => {
  let spy;
  beforeEach(() => {
    spy = jest.spyOn(Console, 'readLineAsync');
  });
  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('readCarNames() 메소드 테스트', () => {
    test('쉼표로 구분된 이름들을 입력받는다', async () => {
      // given
      spy.mockResolvedValue('pobi,woni,jun');

      // when
      const carNames = await InputView.readCarNames();

      // then
      expect(carNames).toEqual(['pobi', 'woni', 'jun']);
    });

    test('이름 앞뒤 공백 제거', async () => {
      // given
      spy.mockResolvedValue(' pobi , woni,jun ');

      // when
      const carNames = await InputView.readCarNames();

      // then
      expect(carNames).toEqual(['pobi', 'woni', 'jun']);
    });

    test('빈 이름 제거', async () => {
      // given
      spy.mockResolvedValue(' pobi , woni,jun ,');

      // when
      const carNames = await InputView.readCarNames();

      // then
      expect(carNames).toEqual(['pobi', 'woni', 'jun']);
    });
  });

  describe('readRoundCount() 메소드 테스트', () => {
    test('입력받은 문자열을 숫자로 변환', async () => {
      // given
      spy.mockResolvedValue('5');

      // when
      const roundCount = await InputView.readRoundCount();

      // then
      expect(roundCount).toBe(5);
    });

    test('입력받은 문자열의 양끝에 공백이 있어도 숫자로 변환', async () => {
      // given
      spy.mockResolvedValue(' 5 ');

      // when
      const roundCount = await InputView.readRoundCount();

      // then
      expect(roundCount).toBe(5);
    });

    test('입력받은 문자열이 숫자로 변환 불가', async () => {
      // given
      spy.mockResolvedValue('5 2');

      // when & then
      await expect(InputView.readRoundCount()).rejects.toThrow('[ERROR]');
    });
  });
});
