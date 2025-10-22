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

    for (let i = 0; i < carCount; i++) {
      if (arr[i].length > 5) {
        throw new Error(`[ERROR] 자동차 이름은 5자 이하로  작성하세요  ${i+1} 번째 자동차 오류 `);
      }
      console.log(arr[i] + ":");
      // const number = Random.pickNumberInRange(0, 9);
      // console.log(number);
    }
  }
}

export default App;
