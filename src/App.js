import { Random, Console } from "@woowacourse/mission-utils";

class App {
  async run() {
    const input = await Console.readLineAsync(
      "경주할 자동차 이름을 입력하세요.(이름은 쉼표(,) 기준으로 구분)"
    );

    //입력받은거 배열로 나누기
    const arr = input.split(",");
    const carCount = arr.length;

    // console.log(arr);
    // console.log(arr.length)

    // #1 자동차 이름 입력 및 유효성 검사 -------------

    /// 1.1 자동차 이름 글자수 제한
    for (let i = 0; i < carCount; i++) {
      if (arr[i].length > 5) {
        throw new Error(`[ERROR] 자동차 이름은 5자 이하로  작성하세요  ${i+1} 번째 자동차 오류 `);
      }
   
    }
    //// 1.2 자동차 이름 공백 시 오류 발생  
    //// 1.3 자동차 이름 중복시 추가 숫자 부여


    // #2 시도 횟수 입력 및 유효성 검사
    const gameCount = await Console.readLineAsync( "시도할 횟수는 몇 회인가요?" );
    //// 2.2 숫자가 아닌 글자 or 음수 입력시 오류 출력
    if (isNaN(gameCount )|| gameCount <0) {
        throw new Error(`[ERROR] 양수의 숫자만 입력 하세요 `);
      }
    console.log(gameCount);

    // #3 자동차 전진 로직 구현
   // const number = Random.pickNumberInRange(0, 9);
      // console.log(number);

    // #4 차수별 실행 결과 출력

    // #5 우승자 판별 및 출력

    // #6 예외 처리 및 프로그램 종료

    // #7 리팩터링 및 함수 분리

    // #8 테스트 코드 작성

  }
}

export default App;
