import {Console} from "@woowacourse/mission-utils";
import InputView from "./InputView.js";
import RacingGame from "./RacingGame.js";

class App {
    async run() {
        try {
            const carNames = await InputView.readCarNames();
            const tryCount = await InputView.readTryCount();

            const game = new RacingGame(carNames, tryCount);

            Console.print(`자동차 객체 생성 완료!`);
            game.cars.forEach((car) => {
                Console.print(`${car.name} : ${car.position}`);
            });
        } catch (error) {
            Console.print(error.message);
        }
    }
}

export default App;