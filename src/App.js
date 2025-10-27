import InputView from './views/InputView.js';
import Validator from './utils/Validator.js';

class App {
    async run() {
        const inputView = new InputView();
        const validator = new Validator();

        const carNamesInput = await inputView.readCarNames();
        const carNames = validator.validateCarNames(carNamesInput);

        const roundInput = await inputView.readRound();
        const round = validator.validateRound(roundInput);
    }
}

export default App;