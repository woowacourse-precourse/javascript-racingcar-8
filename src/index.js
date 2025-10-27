import { MissionUtils } from "@woowacourse/mission-utils";
import App from "./App.js";

class Main {
    async run() {
        const app = new App();
        await app.run();
    }   catch (error) {
        MissionUtils.Console.print(error.message);
    }
}

const main = new Main();
main.run();