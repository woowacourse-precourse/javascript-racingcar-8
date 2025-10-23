import { MissionUtils } from '@woowacourse/mission-utils';
import { ERROR_MESSAGE } from './ErrorMessage.js';

const Input = {
  async readCarNames() {
    const inputs = await MissionUtils.Console.readLineAsync(
      '경주할 자동차 이름을 입력하세요.(이름은 쉼표(,) 기준으로 구분)\n'
    );

    const isValid = /^([가-힣a-zA-Z0-9]{1,5})(\s*,\s*[가-힣a-zA-Z0-9]{1,5})+$/.test(inputs);

    if (!isValid) {
      throw new Error(ERROR_MESSAGE.INVALID_CAR_NAMES_INPUT);
    }

    const names = [...new Set(inputs.split(',').map((name) => name.trim()))];

    if (names.length < 2) {
      throw new Error(ERROR_MESSAGE.INVALID_CAR_NAMES_INPUT);
    }

    return names;
  },

  async readTryCount() {
    const input = await MissionUtils.Console.readLineAsync('시도할 횟수는 몇 회인가요?\n');

    const tryCount = Number(input);

    if (!Number.isInteger(tryCount) || tryCount < 1) {
      throw new Error('[ERROR] 시도 횟수는 1이상의 양의 정수만 가능합니다. (예: 5)');
    }

    return tryCount;
  },
};

export default Input;
