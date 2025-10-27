import { Console } from "@woowacourse/mission-utils";
import { PROMPT_MESSAGES } from "./Constants";

const InputView={
    async readCarNames(){
        const input=await Console.readLineAsync(PROMPT_MESSAGES.GET_CAR_NAMES);
        return input.split(',');
    },

    async readAttemptCount(){
        const input=await Console.readLineAsync(PROMPT_MESSAGES.GET_ATTEMPT_COUNT);
        return Number(input);
    },
};
export default InputView;