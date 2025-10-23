import { Console } from "@woowacourse/mission-utils";
import MESSAGES from "../Constants/Messages.js";

class Prompt {
    async inputName() {
        return await Console.readLineAsync(MESSAGES.INPUT_CAR_NAME_MESSAGE)                
    }

    async inputTime() {
        return await Console.readLineAsync(MESSAGES.INPUT_TIME_MESSAGE)
    }
    
    printResult(winner) {
        Console.print(MESSAGES.FINAL_WINNER_NOTIFY + winner)
    }
}

export default Prompt