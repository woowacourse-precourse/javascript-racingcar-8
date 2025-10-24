import { Random } from '@woowacourse/mission-utils';

class RandomProvider {
  pick0to9() {
    return Random.pickNumberRange(0, 9);
  }
}

export default RandomProvider;
