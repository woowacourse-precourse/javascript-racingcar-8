import {Console} from "@woowacourse/mission-utils";
import InputView from "./InputView.js";
import RacingGame from "./RacingGame.js";

class App {
    async run() {
        try {
            const carNames = await InputView.readCarNames();
            const tryCount = await InputView.readTryCount();

            const game = new RacingGame(carNames, tryCount);
            const results = game.startRace();

            Console.print("실행 결과\n");
            results.forEach((round, index) => {
                Console.print(`🏁 ${index + 1}번째 시도`);
                round.forEach((car) => {
                    Console.print(`${car.name} : ${"-".repeat(car.position)}`);
                });
                Console.print("");
            });
        } catch (error) {
            Console.print(error.message);
        }
    }
}

export default App;