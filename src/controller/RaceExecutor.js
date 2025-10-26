import RandomNumberPicker from "./utils/RandomNumberPicker.js";
import { ACTION } from "./constants/movement.constants.js";

class RaceExecutor {
  execute(participants) {
    const randomNumberPicker = new RandomNumberPicker();
    Array.from({ length: participants.length }).forEach((_, index) => {
      const roundValue = randomNumberPicker.execute();
      if (roundValue >= 4) {
        participants[index].setValue(ACTION.FORWARD);
      }
    });
  }
}

export default RaceExecutor;
