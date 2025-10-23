class Car {
  constructor(name) {
    this.name = name;
    this.position = 0;
  }

  move(num) {
    // 랜덤값이 4 이상이면 한칸 앞으로 전진
    if (num < 4) {
      return;
    }

    this.position += 1;
  }
}

export default Car;
