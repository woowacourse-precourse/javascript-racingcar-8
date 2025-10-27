import InputView from './views/InputView.js';
import Validator from './utils/Validator.js';
import RacingGame from './models/RacingGame.js';

class App {
    async run() {
        const inputView = new InputView();
        const validator = new Validator();

        const carNamesInput = await inputView.readCarNames();
        const carNames = validator.validateCarNames(carNamesInput);

        const roundInput = await inputView.readRound();
        const round = validator.validateRound(roundInput);

        const game = new RacingGame(carNames);

        // TODO: Step 6에서 OutputView 구현 예정
        for (let i = 0; i < round; i++) {
            game.playRound();
        }
    }
}

export default App;