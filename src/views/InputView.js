import { MissionUtils } from "@woowacourse/mission-utils";

const InputView = {
  async readCarArray() {
    const input = await MissionUtils.Console.readLineAsync("");
    return input.split(",").map((name) => name.trim());
  },

  async readTryCount() {
    const input = await MissionUtils.Console.readLineAsync("");
    return input.trim();
  },
};

export default InputView;
