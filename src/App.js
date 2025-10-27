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
            if (!error.message.startsWith("[ERROR]")) {
                Console.print(`[ERROR] ${error.message}`);
            } else {
                Console.print(error.message);
            }

        }
    }
}

export default App;