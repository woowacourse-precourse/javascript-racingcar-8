export function parseCarNames(input) {
  return input.split(',').map((name) => name.trim());
}

export function getCarCount(input) {
  return parseCarNames(input).length;
}
