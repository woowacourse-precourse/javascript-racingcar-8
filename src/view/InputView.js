import { Console } from '@woowacourse/mission-utils';

function splitNameString(nameString) {
  return nameString.split(',').map((name) => name.trim());
}

class InputView {
  async inputString() {
    const nameString = await Console.readLineAsync(
      '경주할 자동차 이름을 입력하세요.(이름은 쉼표(,) 기준으로 구분) \n',
    );

    return splitNameString(nameString);
  }
  async inputCount() {
    const gameCount = await Console.readLineAsync(
      '시도할 횟수는 몇 회인가요? \n',
    );
    return gameCount;
  }
}

export default InputView;
