import { Console } from "@woowacourse/mission-utils";
import MESSAGES from "../Constants/Messages.js";

class Prompt {
    async inputName() {
        return await Console.readLineAsync(MESSAGES.INPUT_CAR_NAME_MESSAGE)                
    }

    async inputTime() {
        return Number(await Console.readLineAsync(MESSAGES.INPUT_TIME_MESSAGE))
    }

    printBoardNotification() {
        Console.print("\n실행 결과")
    }

    printBoard(board) {
        for (const car of board) {
            Console.print(`${car[0]} : ${'-'.repeat(car[1])}`)
        }
        Console.print("")      
    }
    
    printResult(winnerArray) {
        Console.print(MESSAGES.FINAL_WINNER_NOTIFY + winnerArray.join(", "))
    }
}

export default Prompt