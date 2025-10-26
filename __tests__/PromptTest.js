import { Console } from "@woowacourse/mission-utils"
import Prompt from "../src/Ui/prompt.js"
import MESSAGES from "../src/Constants/Messages.js"
import ERROR from "../src/Constants/Error.js"

/* 사용해야 되는 라이브러리 mock형태로 만듬 */
jest.mock("@woowacourse/mission-utils")

describe('Prompt', () => {
  let prompt

  beforeEach(() => {
    prompt = new Prompt()
    jest.clearAllMocks()
  })

  describe('inputName', () => {
    test('사용자가 입력한 자동차 이름을 반환한다', async () => {
      const mockInput = 'pobi,crong,honux'
      Console.readLineAsync.mockResolvedValue(mockInput)

      const result = await prompt.inputName()

      expect(Console.readLineAsync).toHaveBeenCalledWith(
        MESSAGES.INPUT_CAR_NAME_MESSAGE
      )
      expect(result).toBe(mockInput)
    })
  })

  describe('inputTime', () => {
    test('사용자가 입력한 시도 횟수를 숫자로 변환하여 반환한다', async () => {
      Console.readLineAsync.mockResolvedValue('5')

      const result = await prompt.inputTime()

      expect(Console.readLineAsync).toHaveBeenCalledWith(
        MESSAGES.INPUT_TIME_MESSAGE
      )
      expect(result).toBe(5)
    })

    test('입력값이 숫자가 아닐 경우 NaN을 반환한다.', async () => {
      Console.readLineAsync.mockResolvedValue('Q')

      const result = await prompt.inputTime()

      expect(result).toBeNaN()
    })
  })
})