import { RULE } from '../constants/rules.js';
import RandomProvider from './RandomProvider.js';

class RaceEngine {
  shouldAdvance() {
    return RandomProvider.pick0to9() >= RULE.MIN_ADVANCE_THRESHOLD;
  }
}

export default RaceEngine;
