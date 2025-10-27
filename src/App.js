import {Console} from "@woowacourse/mission-utils";
import InputView from "./InputView.js";
import RacingGame from "./RacingGame.js";
import OutputView from "./OutputView.js";

class App {
    async run() {
        try {
            const carNames = await InputView.readCarNames();
            const tryCount = await InputView.readTryCount();

            const game = new RacingGame(carNames, tryCount);
            const result = game.startRace();

            OutputView.printResult(result);
        } catch (error) {
            const message = error.message.startsWith("[ERROR]")
                ? error.message
                : `[ERROR] ${error.message}`;
            Console.print(message);

            throw error;
        }
    }
}

export default App;