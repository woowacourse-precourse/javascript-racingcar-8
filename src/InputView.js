import { Console } from '@woowacourse/mission-utils';

const InputView = {
  /**
   * 경주할 자동차 이름을 입력받습니다.
   * @returns {Promise<string>} 자동차 이름 문자열
   */
  async readCarNames() {
    const input = await Console.readLineAsync('경주할 자동차 이름을 입력하세요.(이름은 쉼표(,) 기준으로 구분)\n');
    return input;
  },
  /**
   * 시도할 횟수를 입력받습니다.
   * @returns {Promise<string>} 시도 횟수 문자열
   */
  async readTryCount() {
    const input = await Console.readLineAsync('시도할 횟수는 몇 회인가요?\n');
    return input;
  },
};

export default InputView;
