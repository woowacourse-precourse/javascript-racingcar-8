class GameRecord {
  constructor(gameNumber, playerNumber) {
    this.record = new Array({ length: playerNumber }, () => new Array(gameNumber));
  }
}

export default GameRecord;
