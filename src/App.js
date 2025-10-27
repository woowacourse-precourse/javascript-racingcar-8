import { Console } from "@woowacourse/mission-utils";
import InputView from "./InputView.js";
import RacingGame from "./RacingGame.js";
import OutputView from "./OutputView.js";

class App {
    async run() {
        try {
            const carNames = await InputView.readCarNames();
            const tryCount = await InputView.readTryCount();

            const game = new RacingGame(carNames, tryCount);
            const results = game.startRace();

            OutputView.printRoundResult(results);
        } catch (error) {
            Console.print(error.message);
        }
    }
}

export default App;