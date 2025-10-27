import { MissionUtils } from "@woowacourse/mission-utils";

export class Helper {
  /**
   * 사용자로부터 입력을 받습니다.
   * @param {string} message 입력 메시지
   * @returns {Promise<string>} 사용자 입력
   */
  static async handleInput(message) {
    return MissionUtils.Console.readLineAsync(message);
  }

  /**
   * 에러를 처리합니다.
   * @param {Error} error 에러 객체
   */
  static handleError(error) {
    throw new Error(`[ERROR] ${error.message}`);
  }

  /**
   * 출력을 처리합니다.
   * @param {string} message 출력 메시지
   */
  static handleOutput(message) {
    MissionUtils.Console.print(message);
  }
}
