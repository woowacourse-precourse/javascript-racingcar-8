import { Console } from "@woowacourse/mission-utils";
import { Validator } from "./Validator.js";

export class InputManager {
  static async readInputString(msg) {
    const inputLine = await Console.readLineAsync(msg);
    Validator.validateInputString(inputLine.trim());
    return inputLine.trim();
  }

  static async readInputNumber(msg) {
    const inputLine = await Console.readLineAsync(msg);
    Validator.validateInputNumber(inputLine.trim());
    return +inputLine.trim();
  }

  static async readInputSplitWithComma(msg) {
    const inputLine = await this.readInputString(msg);
    return inputLine.split(",").map((str) => str.trim());
  }
}
