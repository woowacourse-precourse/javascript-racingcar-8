import GameRecord from "./GameRecord";

class GameController {
  constructor(cars, gameNumber) {
    this.cars = cars;
    this.gameNumber = gameNumber;
    this.gameRecord = new GameRecord(cars.length, gameNumber);
  }
}

export default GameController;
