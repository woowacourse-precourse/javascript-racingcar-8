import { Random, Console } from "@woowacourse/mission-utils";
class App {
  async run() {
    const game = new Game()
    // 플레이어 초기화
    await game.initPlayers()
    console.log('hi');
    await game.initTurns()
    game.initGame()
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
    const input = await this.getInput("경주할 자동차 이름을 입력하세요.(이름은 쉼표(,) 기준으로 구분)\n")
    // 유효성검사
    this.checkPlayerInputValid(input)
    // 파싱해서 배열초기화
    this.players.push(...this.parseInputToPlayers(input))
    this.players.forEach(player => this.score[player] = 0)
  }

  // 입력 받기
  async getInput(query) {
    const input = await Console.readLineAsync(query)
    return input
  }

  // 문자열이 형식에 맞는 입력인지 검사
  checkPlayerInputValid(input) {
    const regex = /^[^,\s]{1,5}(\s*,\s*[^,\s]{1,5})*$/
    // [^,\s]{1,5}  ,랑 공백 제외한 문자들로 이루어진 1~5개 글자
    // (\s*,\s*[^,\s]{1, 5})*  ,기준 양옆 공백을 허용하고
    const result = regex.test(input)
    if(!result) throw new Error("[ERROR] 올바른 형식의 사용자 입력!")
    return
  }

  // 문자열을 , 기준으로 분리
  parseInputToPlayers(input) {
    const regex = /\s*,\s*/
    return input.split(regex)
  }


  // 턴수 받는 함수
  async initTurns() {
    const input = await this.getInput("시도할 횟수는 몇 회인가요?\n")
    // 턴수 유효성 검사
    this.checkTurnsInputValid(input)
    // 턴수 기록
    this.turns = Number(input)
    console.log(this.turns);
  }

  // 턴수 유효성 검사
  checkTurnsInputValid (input) {
    const regex = /^[1-9][0-9]*$/ // 0, 음수, 일반문자는 받지못함
    const result = regex.test(input)
    if(!result) throw new Error("[ERROR] 올바른 횟수를 입력!!")
    return
  }

  // 게임시작
  initGame() {
    Console.print("실행 결과")
    for(let i = 0; i < this.turns; i++) {
      // movePlayers
      this.playTurn()
      // printScores
      this.printTurn()
    }
    const result = this.getGameResult()
    this.printGameResult(result)
  }
  // 자동차 이동
  playTurn() {
    this.players.forEach(player => {
      this.movePlayer(player)
    })
  }

  // 각 자동차 이동
  movePlayer(player) {
    const distance = Random.pickNumberInRange(0, 9)
    if(distance >= 4) this.score[player] = (this.score[player] || 0) + distance
  }
  // 이동 결과 출력
  printTurn() {
    const result = this.players.reduce((acc, player) => {
      acc += `${player} : ${'-'.repeat(this.score[player])}\n`
      return acc
    }, "")
    // Console.print(result)
  }
  // 전체 게임 결과 분석
  getGameResult() {
    Console.print(this.score)
    const entries = Object.entries(this.score)
    const bestScore = entries.reduce((acc, [player, score]) => {
      if(score > acc) acc = score
      return acc
    }, 0)
    const winners = entries
      .filter(([player, score]) => score == bestScore) // [['이름1', 최고점], ['이름2', 최고점]]
      .map(([player, score]) => player) // ['이름1', '이름2']
    return winners
  }
  // 전체 게임 결과 출력
  printGameResult(result) {
    
  }

}
export default App;