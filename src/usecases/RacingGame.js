import { MissionUtils } from "@woowacourse/mission-utils";
import MESSAGES from "../constants/messages.js";
import Validation from "../utill/Validation.js";

class RacingGame {
  async run() {
    try {
      MissionUtils.Console.print(MESSAGES.TEXT.ASK_NAMES);
      const namesInput = await MissionUtils.Console.readLineAsync();

      const names = Validation.parseNames(namesInput);
      Validation.validateNames(names);
    } catch (error) {}
  }
}

export default RacingGame;
