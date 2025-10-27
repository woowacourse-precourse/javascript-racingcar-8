import { Console } from '@woowacourse/mission-utils';

class InputView {
  static async readCarNames() {
    const carNamesString = await Console.readLineAsync(
      '경주할 자동차 이름을 입력하세요.(이름은 쉼표(,) 기준으로 구분)\n'
    );
    return carNamesString
      .split(',')
      .filter((name) => name.length > 0)
      .map((name) => name.trim());
  }

  static async readRoundCount() {
    const roundCountString = await Console.readLineAsync('시도할 횟수는 몇 회인가요?\n');
    const roundCount = Number(roundCountString.trim());
    if (Number.isNaN(roundCount)) {
      throw new Error('[ERROR] 유효한 숫자를 입력해 주세요.');
    }
    if (roundCount < 0 || roundCount > 9) {
      throw new Error('[ERROR] 라운드 수는 0이상 9이하 까지 가능합니다.');
    }
    return roundCount;
  }
}

export default InputView;
