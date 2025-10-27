import { Console } from '@woowacourse/mission-utils';
import Game from './game';

class App {
    constructor() {
        this.game = new Game();
    }
    async run() {
        const input = await Console.readLineAsync(
            '경주할 자동차 이름을 입력하세요.(이름은 쉼표(,) 기준으로 구분)\n'
        );
        const result = this.game.start(input);
        Console.print(`최종 우승자 : ${result}`);
    }
}

export default App;
