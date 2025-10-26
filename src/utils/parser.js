export default function parseCarNames(input) {
  return input.split(',').map((name) => name.trim());
}

