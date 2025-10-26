import { MissionUtils } from "@woowacourse/mission-utils";

const InputView = {
  async readCarArray() {
    const input = await MissionUtils.Console.readLineAsync();
    return input;
  },

  async readTryCount() {
    const input = await MissionUtils.Console.readLineAsync();
    return input;
  },
};

export default InputView;
