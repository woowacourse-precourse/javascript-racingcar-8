import { Random, Console } from "@woowacourse/mission-utils";
class App {
  async run() {
    const game = new Game()
    await game.getPlayers()
    console.log('hi');
  }
}

class Game {
  // 게임구성하는 플레이어, 점수판 선언
  constructor() {
    // 플레이어, 점수판, 게임진행횟수
    this.players = []
    this.score = {}
    this.turns = 0
  }
  // 플레이어 입력 받기
  async getPlayers() {
    const input = await Console.readLineAsync("경주할 자동차 이름을 입력하세요.(이름은 쉼표(,) 기준으로 구분)\n")
    console.log(input);
  }
  // 문자열을 , 기준으로 분리
  parseInput(input) {

  }
  // 플레이어별 위치 초기화
  initScore() {
    
  }
  // 진행할 턴 수 받기
  getTurns() {

  }
  
}
export default App;
