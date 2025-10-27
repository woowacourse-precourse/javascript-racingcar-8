import { MissionUtils } from "@woowacourse/mission-utils";
import { RACING_VALIDATION } from "../utils/constant.js";

class Racing {
  constructor(players) {
    this._validatePlayers(players);
    this._players = players;
  }

  get players() {
    return this._players;
  }

  _validatePlayers(players) {
    if (!players || players.length === 0) {
      throw new Error("경주할 자동차가 없어요");
    } else if (players.length < 2) {
      throw new Error("플레이어는 최소 2명이어야 해요.");
    }
  }

  isMove() {
    return (
      MissionUtils.Random.pickNumberInRange(
        RACING_VALIDATION.RANDOM_MIN,
        RACING_VALIDATION.RANDOM_MAX
      ) >= RACING_VALIDATION.THRESHOLD
    );
  }

  race() {
    this._players.forEach((car) => {
      if (this.isMove()) {
        car.move(1);
      }
    });
  }

  getWinner() {
    const maxLocation = Math.max(...this._players.map((car) => car.location));
    return this._players
      .filter((car) => car.location === maxLocation)
      .map((car) => car.name);
  }
}

export default Racing;
