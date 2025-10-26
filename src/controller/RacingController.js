import RacingGame from '../model/RacingGame.js';
import OutputView from '../view/OutputView.js';

class RacingController {
  constructor() {
    this.outputView = new OutputView();
  }

  run(carNames, tryCount) {
    const game = new RacingGame(carNames);

    Array.from({ length: tryCount }).forEach(() => {
      game.play();
      this.outputView.printRaceStatus(game.getCars());
    });

    this.outputView.printWinners(game.getWinners());
  }
}

export default RacingController;
