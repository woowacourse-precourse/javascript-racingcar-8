class Car {
  constructor(name) {
    // 1.3번 기능 구현: 자동차 이름 5자 이하 검증
    if (name.length > 5) {
      throw new Error("[ERROR] 자동차 이름은 5자 이하만 가능합니다.");
    }
    if (name.length === 0) {
      throw new Error("[ERROR] 자동차 이름은 공백일 수 없습니다.");
    }

    this.name = name;
    this.position = 0;
  }
  // 이어서 전진 로직(2.3)이 들어갈 메서드
  move() {
    // ...
  }
  
  // 이어서 출력 로직(2.4)이 들어갈 메서드
  getDisplay() {
    return `${this.name} : ${'-'.repeat(this.position)}`;
  }
}

export default Car;