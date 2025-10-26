class InputParser {
  static parseCarNames(input) {
    if (!input) return [];
    return input.split(",").map((name) => name.trim());
  }
}

export default InputParser;
