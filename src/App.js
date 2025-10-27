import {Console} from "@woowacourse/mission-utils";
import InputView from "./InputView.js";
import RacingGame from "./RacingGame.js";

class App {
    async run() {
        try {
            const carNames = await InputView.readCarNames();
            const game = new RacingGame(carNames);

            Console.print("자동차 이름이 정상적으로 입력되었습니다!");
        } catch (error) {
            Console.print(error.message);
        }
    }
}

export default App;