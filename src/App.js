import { Console, Random } from '@woowacourse/mission-utils';
import InputView from './views/InputView';
import RacingGame from './models/RacingGame';
import OutputView from './views/OutputView';

class App {
  async run() {
    // 차들 이름 입력받아 어레이로 반환
    const carNames = await InputView.readCarNames();

    // 차들 이름으로 RacingGame 인스턴스 만들기
    const game = new RacingGame(carNames);
    const cars = game.getCars();

    // 카운트 입력받기
    const roundCount = await InputView.readRoundCount();

    // 게임 실행 및 과정 출력
    Console.print('실행 결과');
    for (let i = 0; i < roundCount; i += 1) {
      const goAndStopArray = cars.map(() => Random.pickNumberInRange(0, 9));
      game.playRound(goAndStopArray);
      OutputView.printCars(cars);
    }

    // 게임 결과 출력
    const winners = game.getWinnerArray();
    OutputView.printWinners(winners);
  }
}

export default App;
