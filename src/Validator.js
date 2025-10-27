import { ERROR } from './Constants.js';

const Validator = {
  carName(carNames) {
    carNames.forEach((car) => {
      const name = car.trim();
      if (name === '') {
        throw new Error(ERROR.EMPTY_NAME);
      }
      if (name.length > 5) {
        throw new Error(ERROR.TOO_LONG_NAME);
      }
      return carNames;
    });
  },

  tryCount(count) {
    if (Number.isNaN(count)) {
      throw new Error(ERROR.NOT_NUMBER);
    }
    if (count < 1) {
      throw new Error(ERROR.MIN_NUMBER);
    }
    return count;
  },
};

export default Validator;
