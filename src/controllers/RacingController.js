import InputView from '../views/InputView.js';
import OutputView from '../views/OutputView.js';
import Validator from '../utils/Validator.js';
import RacingGame from '../models/RacingGame.js';

class RacingController {
    async run() {
        const inputView = new InputView();
        const outputView = new OutputView();
        const validator = new Validator();

        const carNamesInput = await inputView.readCarNames();
        const carNames = validator.validateCarNames(carNamesInput);

        const roundInput = await inputView.readRound();
        const round = validator.validateRound(roundInput);

        const game = new RacingGame(carNames);

        outputView.printResultHeader();

        for (let i = 0; i < round; i++) {
            game.playRound();
            outputView.printRoundResult(game.getCars());
        }

        const winners = game.getWinners();
        outputView.printWinners(winners);
    }
}

export default RacingController;