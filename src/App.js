import { Console } from '@woowacourse/mission-utils';
import Game from './game.js';

class App {
    constructor() {
        this.game = new Game();
    }
    async run() {
        const carNames = await Console.readLineAsync(
            '경주할 자동차 이름을 입력하세요.(이름은 쉼표(,) 기준으로 구분)\n'
        );
        await this.game.start(carNames);
    }
}

export default App;
