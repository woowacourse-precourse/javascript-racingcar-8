import { Random, Console } from "@woowacourse/mission-utils";

class App {
  async run() {
    const input = await Console.readLineAsync(
      "경주할 자동차 이름을 입력하세요.(이름은 쉼표(,) 기준으로 구분)\n"
    );

    //입력받은거 배열로 나누기 + trim 추가
    const carArr = input.split(",").map(name => name.trim());
    const carCount = carArr.length;

    // #1 자동차 이름 입력 및 유효성 검사 -------------

    /// 1.1 자동차 이름 글자수 제한
    for (let i = 0; i < carCount; i++) {
      if (carArr[i].length > 5) {
        throw new Error(
          `[ERROR] 자동차 이름은 5자 이하로 작성하세요 ${
            i + 1
          } 번째 자동차 오류 `
        );
      }
    }
    //// 1.2 자동차 이름 공백 시 오류 발생
    if (carArr.some(name => name === "")) {
      throw new Error("[ERROR] 자동차 이름에 공백이 포함될 수 없습니다. ");
    }

    // #2 시도 횟수 입력 및 유효성 검사
    const gameCount = await Console.readLineAsync("시도할 횟수는 몇 회인가요?\n");
    //// 2.2 숫자가 아닌 글자 or 음수 입력시 오류 출력
    if (isNaN(gameCount) || gameCount < 0) {
      throw new Error(`[ERROR] 양수의 숫자만 입력 하세요 `);
    }

    // 입력받은 자동차를 split해서 만든 리스트를 map으로 변환.
    const carMap = new Map();
    carArr.forEach((name) => {
      carMap.set(name, 0); // 각 자동차의 초기 이동거리(또는 전진 횟수)를 0으로 설정
    });

    Console.print("\n실행 결과");

    // #3 자동차 전진 로직 구현
    for (let i = 0; i < gameCount; i++) {
      // 먼저 모든 자동차 이동
      for (const name of carArr) {
        const randomNum = Random.pickNumberInRange(0, 9);
        if (randomNum >= 4) {
          carMap.set(name, carMap.get(name) + 1);
        }
      }

      //#4 차수별 실행 결과 출력 - 이동 후 한꺼번에 출력
      for (const name of carArr) {
        Console.print(`${name} : ${"-".repeat(carMap.get(name))}`);
      }
      Console.print("");
    }

    // #5 우승자 판별 및 출력
    const winner = [];
    const max = Math.max(...carMap.values());
    for (const [name, distance] of carMap) {
      if (distance === max) {
        winner.push(name);
      }
    }
    Console.print(`최종 우승자 : ${winner.join(", ")}`);

    // #6 예외 처리 및 프로그램 종료

    // #7 리팩터링 및 함수 분리

    // #8 테스트 코드 작성
  }
}

export default App;