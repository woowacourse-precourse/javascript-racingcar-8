import Car from "./domain/car.js";
import Racing from "./domain/racing.js";
import { RACING_VALIDATION } from "./utils/constant.js";
import { Helper } from "./utils/helper.js";

class App {
  async run() {
    try {
      const players = await this._getPlayers();
    } catch (error) {
      Helper.handleError(error);
    }
  }

  async _getPlayers() {
    const playerNames = await Helper.handleInput(
      "경주할 자동차 이름을 입력하세요.(이름은 쉼표(,) 기준으로 구분)\n"
    );
    return playerNames.split(",").map((name) => new Car(name));
  }
}

export default App;
