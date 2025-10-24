import { Random } from '@woowacourse/mission-utils';

class RandomProvider {
  static pick0to9() {
    return Random.pickNumberInRange(0, 9);
  }
}

export default RandomProvider;
