import MESSAGES from "../constants/message.js";

class Validation {
  static fail(msg) {
    if (msg.startsWith(`[ERROR]`)) {
      throw new Error(msg);
    }
    throw new Error(`[ERROR] ${msg}`);
  }

  static parseNames(inputText) {
    const text = inputText?.trim();
    if (!text) Validation.fail(MESSAGES.ERROR.NAMES_REQUIRED);

    const names = text.split(",").map((name) => name.trim());
    if (names.some((name) => name === "")) {
      Validation.fail(MESSAGES.ERROR.EMPTY_NAME);
    }
    return names;
  }
}

export default Validation;
