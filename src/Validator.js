import { ERROR_MESSAGES } from "./Constants";

const Validator={
    validateCarNames(names){
        if(names.some(name=>name.length>5||name.length===0)){
           throw new Error(`[ERROR] ${ERROR_MESSAGES.INVALID_CAR_NAME_LENGTH}`);
        }
    },

    validateAttemptCount(count){
        if(isNaN(count)||count<1){
            throw new Error(`[ERROR] ${ERROR_MESSAGES.INVALID_ATTEMPT_COUNT}`);
        }
    },
};

export default Validator;