import { Random } from '@woowacourse/mission-utils';
import { GAME_RULES } from '../constants/index.js';

export const generateRandomNumber = () => {
  return Random.pickNumberInRange(
    GAME_RULES.RANDOM_NUMBER_MIN,
    GAME_RULES.RANDOM_NUMBER_MAX
  );
};

export const shouldMoveForward = () => {
  const randomNumber = generateRandomNumber();
  return randomNumber >= GAME_RULES.MOVE_FORWARD_THRESHOLD;
};
