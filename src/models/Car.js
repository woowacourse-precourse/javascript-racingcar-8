/**
 * 자동차 클래스
 * @class
 */
class Car {
  /**
   * 자동차 이름의 최대 길이
   * @static
   * @readonly
   * @type {number}
   */
  static MAX_NAME_LENGTH = 5;

  /**
   * @type {string}
   */
  #name;

  /**
   * @type {number}
   */
  #position = 0;

  /**
   * Car 인스턴스를 생성
   * @param {string} name - 자동차 이름
   * @param {number} position - 초기 위치
   * @throws {Error} 이름이 5자를 초과하면 에러 발생
   */
  constructor(name, position = 0) {
    Car.#validateName(name);
    this.#name = name;
    this.#position = position;
  }

  /**
   * 자동차 이름을 검증
   * @param {string} name - 검증할 이름
   * @throws {Error} 검증 실패 시 에러 발생
   */
  static #validateName(name) {
    if (name.length > Car.MAX_NAME_LENGTH) {
      throw new Error(`[ERROR] 자동차 이름은 ${Car.MAX_NAME_LENGTH}자 이하만 가능합니다.`);
    }
  }

  /**
   * 자동차 이름을 반환
   * @returns {string} - 자동차 이름
   */
  getName() {
    return this.#name;
  }

  /**
   * 자동차의 현재 위치를 반환
   * @returns {number} - 현재 위치 (0부터 시작)
   */
  getPosition() {
    return this.#position;
  }

  /**
   * 자동차를 이동시킨다
   * @param {boolean} isValid - true면 전진, false면 정지
   */
  move(isValid) {
    if (isValid) {
      this.#position += 1;
    }
  }

  /**
   * 자동차의 위치를 바의 형태로 표현
   * @returns {string} - 현재 위치를 '-'의 개수로 표현
   */
  getPositionBar() {
    return '-'.repeat(this.#position);
  }
}

export default Car;
