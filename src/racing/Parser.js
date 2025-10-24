/**
 * @typedef {Object} RacingInputRaw
 * @property {string} nameLine
 * @property {string} countLine
 */

/**
 * @typedef {Object} RacingInputParsed
 * @property {string[]} names
 * @property {number} tryCount
 */

/**
 * @param {RacingInputRaw} raw
 * @returns {RacingInputParsed}
 */

export function parseRacingInput(raw) {
  const names = raw.nameLine.split(",").map((n) => n.trim());
  const tryCount = Number(raw.countLine.trim());
  return { names, tryCount };
}
