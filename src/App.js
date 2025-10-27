import {Console} from "@woowacourse/mission-utils";
import InputView from "./InputView.js";
import RacingGame from "./RacingGame.js";

class App {
    async run() {
        try {
            const carNames = await InputView.readCarNames();
            const tryCount = await InputView.readTryCount();

            const game = new RacingGame(carNames, tryCount);
            Console.print(`자동차 ${game.cars.length}대, 시도 횟수 ${game.tryCount}회로 설정되었습니다.`);
        } catch (error) {
            Console.print(error.message);
        }
    }
}

export default App;