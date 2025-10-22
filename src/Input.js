import { MissionUtils } from '@woowacourse/mission-utils';
import { ERROR_MESSAGE } from './ErrorMessage.js';

const Input = {
  async readCarNames() {
    const inputs = await MissionUtils.Console.readLineAsync(
      '경주할 자동차 이름을 입력하세요.(이름은 쉼표(,) 기준으로 구분)\n'
    );

    // 쉼표 기준으로 나눠지는지, 5글자 이하인지 확인
    const isValid = /^(\w{1,5})(\s*,\s*\w{1,5})+$/.test(inputs);

    if (!isValid) {
      throw new Error(ERROR_MESSAGE.INVALID_CAR_NAMES_INPUT);
    }

    // 쉼표를 기준으로 나누고 공백을 제거 및 중복 제거
    const names = [...new Set(inputs.split(',').map((name) => name.trim()))];

    // 자동차 이름이 2개 이상인지 확인
    if (names.length < 2) {
      throw new Error(ERROR_MESSAGE.INVALID_CAR_NAMES_INPUT);
    }

    return names;
  },
};

export default Input;
