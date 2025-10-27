import { MissionUtils } from "@woowacourse/mission-utils";
import MESSAGES from "../constants/messages.js";
import Validation from "../util/Validation.js";

class RacePrompter {
  static async promptInputs() {
    MissionUtils.Console.print(MESSAGES.TEXT.ASK_NAMES);
    const namesLine = await MissionUtils.Console.readLineAsync();

    MissionUtils.Console.print(MESSAGES.TEXT.ASK_TRIES);
    const attemptsLine = await MissionUtils.Console.readLineAsync();

    const carNames = Validation.parseNames(namesLine);
    Validation.validateNames(carNames);

    const attempts = Validation.parseTryCount(attemptsLine);
    Validation.validateTryCount(attempts);

    return { carNames, attempts };
  }
}

export default RacePrompter;
