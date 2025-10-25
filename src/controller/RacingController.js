import RacingGame from '../model/RacingGame.js';
import OutputView from '../view/OutputView.js';

class RacingController {
  constructor() {
    this.outputView = new OutputView();
  }

  run(carNames, tryCount) {
    const game = new RacingGame(carNames);

    for (let race = 0; race < tryCount; race++) {
      game.play();
      this.outputView.printRaceStatus(game.getCars());
    }

    this.outputView.printWinners(game.getWinners());
  }
}

export default RacingController;
