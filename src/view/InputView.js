import { Console } from '@woowacourse/mission-utils';

class InputView {
  static async readCarNames() {
    const input = await Console.readLineAsync(
      '경주할 자동차 이름을 입력하세요.(이름은 쉼표(,) 기준으로 구분)\n'
    );
    return this.#parseCarNames(input);
  }

  static #parseCarNames(input) {
    return input.split(',').map(name => name.trim());
  }

  static async readRounds() {
    const input = await Console.readLineAsync('시도할 횟수는 몇 회인가요?\n');
    return this.#parseRounds(input);
  }

  static #parseRounds(input) {
    const rounds = Number(input);
    return rounds;
  }
}

export default InputView;