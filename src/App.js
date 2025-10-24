import { Random, Console } from "@woowacourse/mission-utils";
class App {
  async run() {
    const game = new Game()
    // 플레이어 초기화
    await game.initPlayers()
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
  // 플레이어 초기화 서브 매니저
  async initPlayers() {
    // 입력받고
    const input = await this.getPlayersInput()
    // 유효성검사
    this.checkPlayerInputValid(input)
    // 파싱해서 배열초기화
    this.players.push(...this.parseInputToPlayers(input))
  }

  // 플레이어 입력 받기
  async getPlayersInput() {
    const input = await Console.readLineAsync("경주할 자동차 이름을 입력하세요.(이름은 쉼표(,) 기준으로 구분)\n")
    return input
  }

  // 문자열이 형식에 맞는 입력인지 검사
  checkPlayerInputValid(input) {
    const regex = /^[^,\s]{1,5}(\s*,\s*[^,\s]{1,5})*$/
    // [^,\s]{1,5}  ,랑 공백 제외한 문자들로 이루어진 1~5개 글자
    // (\s*,\s*[^,\s]{1, 5})*  ,기준 양옆 공백을 허용하고
    const result = regex.test(input)
    if(!result) throw new Error("[ERROR]")
    return
  }

  // 문자열을 , 기준으로 분리
  parseInputToPlayers(input) {
    const regex = /\s*,\s*/
    return input.split(regex)
  }


  // 플레이어별 위치 초기화
  initScore() {
    
  }
  // 진행할 턴 수 받기
  getTurns() {

  }
  
}
export default App;