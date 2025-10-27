import InputView from './InputView.js';
import OutputView from './OutputView.js';
import RacingGame from './RacingGame.js';

class App {
  async run() {

    const carNamesString = await InputView.readCarNames();
    const tryCountString = await InputView.readTryCount();

    const tryCount = Number(tryCountString);
    const game = new RacingGame(carNamesString);

    OutputView.printStartMessage();

    for (let i = 0; i < tryCount; i++) {
      // 게임을 1라운드 진행. (모든 Car가 move() 실행)
      game.playRound();
      
      // 1라운드 결과를 출력.
      OutputView.printRoundResult(game.getCars());
    }

    // 반복문이 끝나면(게임 종료), 우승자를 계산.
    const winners = game.getWinners();

    // 8. 최종 우승자를 출력.
    OutputView.printWinners(winners);
  }
}

export default App;