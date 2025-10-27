import {Console} from "@woowacourse/mission-utils";
import InputView from "./InputView.js";

class App {
    async run() {
        try {
            const carNames = await InputView.readCarNames();
            Console.print(`입력된 이름: ${carNames}`);
        } catch (error) {
            Console.print(error.message);
        }
    }
}

export default App;