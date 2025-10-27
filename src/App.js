import Racing from "./Model/Racing.js"
import Prompt from "./Ui/prompt.js"
import PromptValidator from "./Validator/PromptValidator.js"

class App {
  async run() {
    const prompt = new Prompt()

    const carNames = await prompt.inputName()
    const times = await prompt.inputTime()

    const promptValidator = new PromptValidator(carNames, times)
    // 검증
    promptValidator.run()

    const racing = new Racing(carNames, times)

    prompt.printBoardNotification()
    // 레이싱 횟수만큼 시도
    for (let i = 0; i < times; i++) {
      racing.startRacing()
      prompt.printBoard(racing.getBoard())
    }

    const winners = racing.checkWinner()
    prompt.printResult(winners)
  }
}

export default App
