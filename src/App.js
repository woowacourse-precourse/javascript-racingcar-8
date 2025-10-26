import Race from "./Race.js";
import { output, getRandomValue } from "./utils.js";
import {
  getCarNames,
  getTryCount,
  extractUniqueCarNames,
} from "./raceService.js";
import { OUTPUT_MESSAGES } from "./constants.js";

class App {
  async run() {
    try {
      const namesInput = await getCarNames();
      const uniqueNames = extractUniqueCarNames(namesInput);
      const tryCount = await getTryCount();

      const race = Race.ready(uniqueNames);

      output(OUTPUT_MESSAGES.RESULT);
      for (let i = 0; i < tryCount; i++) {
        race.playRound(getRandomValue);
        race.getRoundResultLines().forEach((line) => output(line));
        output("");
      }

      const winners = race.winners();
      const winnerNames = winners.map((w) => w.getName());
      output(`${OUTPUT_MESSAGES.WINNER_ANNOUNCEMENT}${winnerNames.join(", ")}`);
    } catch (error) {
      output(error.message);
      throw error;
    }
  }
}

export default App;
