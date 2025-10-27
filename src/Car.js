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
  // 이어서 전진 로직(9)이 들어갈 메서드
  move() {
    // MissionUtils.Random.pickNumberInRange(0, 9)를 사용한다고 가정
    const randomNumber = MissionUtils.Random.pickNumberInRange(0, 9);
    
    if (randomNumber >= 4) {
      this.position += 1; // 9번: 4 이상일 경우 전진
    }
  }
  
  // 이어서 출력 로직(10)이 들어갈 메서드
  getDisplay() {
    return `${this.name} : ${'-'.repeat(this.position)}`;
  }
}

export default Car;