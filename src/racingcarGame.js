import { createCars, determineWinner, processRound } from "./domain/game.js";
import {
  displayRoundResults,
  displayWinners,
  getCarNamesInput,
  getTryCountInput,
} from "./service/IOService.js";
import { splitCarNames, parseNumber } from "./utils/parser.js";
import { validateCarNames, validateTryCount } from "./utils/validator.js";

const play = async () => {
  const carNamesInput = await getCarNamesInput();
  const tryCountInput = await getTryCountInput();

  const carNames = splitCarNames(carNamesInput);
  validateCarNames(carNames);

  validateTryCount(tryCountInput);
  const tryCount = parseNumber(tryCountInput);

  const cars = createCars(carNames);

  let resultAfterProcessRound = cars;

  for (let i = 0; i < tryCount; i += 1) {
    resultAfterProcessRound = processRound(resultAfterProcessRound);
    displayRoundResults(resultAfterProcessRound);
  }

  const winners = determineWinner(resultAfterProcessRound);
  displayWinners(winners);
};

export default play;
