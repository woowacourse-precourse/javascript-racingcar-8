import { MissionUtils } from "@woowacourse/mission-utils";

// View 역할을 수행합니다.
const InputView = {
    async readCarNames() {
        const USER_INPUT_CAR_NAMES = await MissionUtils.Console.readLineAsync(
            '경주할 자동차 이름을 입력하세요.(이름은 쉼표(,) 기준으로 구분)\n',
        );

        const CAR_NAMES = USER_INPUT_CAR_NAMES.split(',');
        return CAR_NAMES.map((name) => name.trim());
    },

    async readTryCount() {
        const USER_INPUT_TRY_COUNT = await MissionUtils.Console.readLineAsync('시도할 횟수는 몇 회인가요?\n');
        return Number(USER_INPUT_TRY_COUNT);
    },
};

export default InputView;