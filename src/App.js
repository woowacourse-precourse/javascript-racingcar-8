import Car from "./domain/car.js";
import Racing from "./domain/racing.js";
import { RACING_VALIDATION } from "./utils/constant.js";
import { Helper } from "./utils/helper.js";

class App {
  async run() {
    try {
      const players = await this._getPlayers();
      const attemptCount = await this._getAttemptCount();
      const racing = new Racing(players);

      this._runRace(racing, attemptCount);
      this._showWinner(racing);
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

  async _getAttemptCount() {
    const attemptCount =
      await Helper.handleInput("시도할 횟수는 몇 회인가요?\n");
    const count = Number(attemptCount);

    if (isNaN(count) || count < RACING_VALIDATION.MIN_ATTEMPT_COUNT) {
      throw new Error(
        `시도할 횟수는 ${RACING_VALIDATION.MIN_ATTEMPT_COUNT} 이상이어야 해요.`
      );
    }

    return count;
  }

  _runRace(racing, attemptCount) {
    Helper.handleOutput("실행 결과");

    for (let i = 0; i < attemptCount; i++) {
      racing.race();
      this._showRaceResult(racing);
      Helper.handleOutput("\n");
    }
  }

  _showRaceResult(racing) {
    const result = racing.players
      .map((car) => `${car.name} : ${"-".repeat(car.location)}`)
      .join("\n");
    Helper.handleOutput(result);
  }

  _showWinner(racing) {
    const winners = racing.getWinner();
    Helper.handleOutput(`\n최종 우승자 : ${winners.join(", ")}`);
  }
}

export default App;
