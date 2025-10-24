export function parseRacingInput(raw) {
  const names = raw.nameLine.split(",").map((n) => n.trim());
  const tryCount = Number(raw.countLine.trim());
  return { names, tryCount };
}
