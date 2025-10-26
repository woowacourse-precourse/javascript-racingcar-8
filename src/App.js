import { OUTPUT_MESSAGES } from "./constants";
import { output, getRandomValue } from "./utils";
import Race from "./models/Race.js";
import {
  getCarNames,
  getTryCount,
  extractUniqueCarNames,
} from "./services/raceService.js";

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
