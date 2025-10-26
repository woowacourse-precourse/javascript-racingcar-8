/**
 * 자동차 객체를 생성하고 관리하는 모듈
 */
const RacingCar = {
  /**
   * 자동차 이름 배열을 받아 자동차 객체 배열을 생성합니다.
   * @param {string[]} names - 자동차 이름 배열
   * @returns {object[]} - 자동차 객체 배열
   *
   * @example
   * createCars(['pobi', 'woni', 'jun'])
   * // returns: [
   * //   {name: 'pobi', move: 0},
   * //   {name: 'woni', move: 0},
   * //   {name: 'jun', move: 0}
   * // ]
   */
  createCars(names) {
    const cars = names.map((name) => ({
      name: name,
      move: 0,
    }));
    return cars;
  },
};

export default RacingCar;
