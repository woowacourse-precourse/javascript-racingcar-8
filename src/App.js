import { Console } from "@woowacourse/mission-utils";
import { getCarList } from "./features/getCarList.js";
import { playRace } from "./features/playRace.js";
import { getWinner } from "./features/getWinner.js";
import { printWinner } from "./features/printWinner.js";
import { getRaceNum } from "./features/getRaceNum.js";

class App {
  async run() {
    // input
    const carList = await getCarList();
    const raceNum = await getRaceNum();

    // run
    Console.print(MESSAGE.RESULT_TITLE);
    playRace(raceNum, carList);

    // result
    const winner = getWinner(carList);
    printWinner(winner);
  }
}

export default App;
