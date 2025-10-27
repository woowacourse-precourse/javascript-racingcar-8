import MESSAGES from "../constants/messages.js";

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

  static validateNames(names) {
    if (!Array.isArray(names) || names.length === 0) {
      Validation.fail(MESSAGES.ERROR.MIN_ONE_CAR);
    }
    const seen = new Set();
    for (const n of names) {
      if (n.length < 1 || n.length > 5) {
        Validation.fail(MESSAGES.ERROR.NAME_LENGTH(n));
      }
      if (seen.has(n)) {
        Validation.fail(MESSAGES.ERROR.DUP_NAME(n));
      }
      seen.add(n);
    }
  }

  static parseTryCount(inputText) {
    if (inputText == null || inputText.trim() === "") {
      Validation.fail(MESSAGES.ERROR.TRY_REQUIRED);
    }
    const s = inputText.trim();
    if (!/^-?\d+$/.test(s)) {
      Validation.fail(MESSAGES.ERROR.TRY_POS_INT);
    }
    const n = parseInt(s, 10);
    if (!Number.isSafeInteger(n) || n < 1) {
      Validation.fail(MESSAGES.ERROR.TRY_POS_INT);
    }
    return n;
  }

  static validateTryCount(n) {
    if (!Number.isSafeInteger(n) || n < 1) {
      Validation.fail(MESSAGES.ERROR.TRY_POS_INT);
    }
  }
}

export default Validation;
