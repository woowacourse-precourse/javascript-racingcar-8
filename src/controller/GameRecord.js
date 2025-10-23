class GameRecord {
  constructor(gameNumber, playerNumber) {
    this.record = new Array({ length: playerNumber }, () => 0);
  }

  record(cars) {}
}

export default GameRecord;
