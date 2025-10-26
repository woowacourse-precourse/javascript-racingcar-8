import { Random } from '@woowacourse/mission-utils';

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
  /**
   * 자동차 객체 배열을 받아 1회 레이스를 진행합니다.
   * 0~9 사이의 무작위 값이 4 이상이면 전진합니다.
   * @param {object[]} cars - 자동차 객체 배열
   * @returns {object[]} - 1회 레이스 후 업데이트 된 자동차 객체 배열
   */
  raceOnce(cars) {
    // 1. 각 car 객체 업데이트
    const updatedCars = cars.map((car) => {
      // 2. 랜덤 숫자 생성
      const randomNumber = Random.pickNumberInRange(0, 9);
      // 3. 전진 조건
      if (randomNumber >= 4) {
        // 4. 'move'를 1 증가시킨 새 객체 반환
        return { ...car, move: car.move + 1 };
      }

      // 5. 전진하지 않으면 원객체 반환
      return car;
    });
    return updatedCars;
  },
  /**
   * 레이스가 끝난 자동차 배열에서 최종 우승자를 찾아 반환합니다.
   * @param {object[]} cars - 자동차 객체 배열
   * @returns {string[]} - 우승자 이름 배열
   */
  getWinners(cars) {
    // 1. 최대 이동 횟수 찾기
    const moves = cars.map((car) => car.move);
    const maxMove = Math.max(...moves);

    // 2. 최대 횟수와 일치하는 우승자 찾기
    const winners = cars.filter((car) => car.move === maxMove).map((winner) => winner.name);

    return winners;
  },
};

export default RacingCar;
