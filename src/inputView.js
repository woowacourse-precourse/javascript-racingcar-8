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
};

export default InputView;
