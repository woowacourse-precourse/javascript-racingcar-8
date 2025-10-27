import { Console } from '@woowacourse/mission-utils';

const InputView = {
  async carNames() {
    const input = await Console.readLineAsync(
      '경주할 자동차 이름을 입력하세요.\n',
    );
    return input.split(',').map((name) => name.trim());
  },

  async tryCount() {
    const input = await Console.readLineAsync('시도할 횟수를 입력하세요.\n');
    return Number(input.trim());
  },
};

export default InputView;
