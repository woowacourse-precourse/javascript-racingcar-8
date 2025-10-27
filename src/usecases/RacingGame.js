import { MissionUtils } from "@woowacourse/mission-utils";
import MESSAGES from "../constants/messages.js";
import Validatin from "../utill/Validation.js";

class RacingGame {
  async run() {
    try {
      MissionUtils.Console.print(MESSAGES.TEXT.ASK_NAMES);
      const namesInput = await MissionUtils.Console.readLineAsync();

      const names = Validatin.parseNames(namesInput);
    } catch (error) {}
  }
}

export default RacingGame;
