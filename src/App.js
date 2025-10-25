import { getCarList } from "./features/getCarList.js";
import { playRace } from "./features/playRace.js";
import { getWinner } from "./features/getWinner.js";
import { getRaceNum } from "./features/getRaceNum.js";
import { printResultTitle, printWinner } from "./features/console.js";

class App {
  async run() {
    // input
    const carList = await getCarList();
    const raceNum = await getRaceNum();

    // run
    printResultTitle();
    playRace(raceNum, carList);

    // result
    const winner = getWinner(carList);
    printWinner(winner);
  }
}

export default App;
