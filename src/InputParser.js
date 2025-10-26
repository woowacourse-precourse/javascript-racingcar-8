class InputParser {
  static parseCarNames(input) {
    if (!input) return [];
    return input.split(",").map((name) => name.trim());
  }
  static parseRound(input) {
    if (!input) return null;
    const round = Number(input);

    return round;
  }
}

export default InputParser;
