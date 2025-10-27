import { Console } from "@woowacourse/mission-utils";
import RacingGame from "./RacingGame.js"; // RacingGame 가져오기

class App {
  async run() {
    const game = new RacingGame();

    try {
        // 1.1, 1.4번 기능을 위해 사용자 입력 받기
        const carNames = await Console.readLineAsync("경주할 자동차 이름을 입력하세요.(이름은 쉼표(,) 기준으로 구분)\n");
        game.setCars(carNames);

        const attemptsInput = await Console.readLineAsync("시도할 횟수는 몇 회인가요?\n");
        game.setAttempts(attemptsInput);

        // 2.4번 기능: 실행 결과 헤더 출력
        Console.print("\n실행 결과");

        // 2.1번 기능: 경주 시작
        game.startRace(); 

        // 3.1~3.5번 기능: 우승자 출력
        const winners = game.getWinners();
        Console.print(`최종 우승자 : ${winners.join(', ')}`);

    } catch (error) {
        // 1.6번 기능: [ERROR] 출력 후 종료
        Console.print(error.message);
    }
  }
}

export default App;