import { MissionUtils } from '@woowacourse/mission-utils';
import InputView from '../views/InputView.js';
import { PROMPT } from '../constants/prompts.js';
import ParsingService from '../services/ParsingService.js';
import CarFactory from '../services/CarFactory.js';
import InputValidator from '../services/InputValidator.js';

class RaceController {
  async getCarsFromUserInput() {
    const input = await InputView.readLine(PROMPT.CAR_NAMES + '\n');
    const carNames = ParsingService.parseCarNames(input);
    InputValidator.validateCarNames(carNames);
    return CarFactory.toCars(carNames);
  }

  async getAttemptCountFromUserInput() {
    const input = await InputView.readLine(PROMPT.ATTEMPTS + '\n');
    ParsingService.parseAttemptCount(input);
    InputValidator.validateAttemptCount(input);
    return Number(input);
  }
}

export default RaceController;
