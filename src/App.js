import { Console } from "@woowacourse/mission-utils";
import{ carGame } from "./carGame.js";

class App {
  async run() {

    try {

    const nameInput = await Console.readLineAsync("경주할 자동차 이름을 입력하세요.(이름은 쉼표(,) 기준으로 구분) \n")
    this.parseNames(nameInput);

    const countInput =  await Console.readLineAsync("시도할 횟수는 몇 회인가요? \n")

    await carGame.start(nameInput, countInput);


    } catch (e) {
      const msg = e instanceof Error ?  e.message : String(e);
      const out = msg.startsWith("[ERROR]") ? msg : "[ERROR]";
      Console.print(out);
      throw new Error(out);

    }
  }

  parseNames(input) {
    if (typeof input !== "string") throw new Error ("[ERROR] 입력 형식 오류");
    const names = input.split(",").map((s) => s.trim());
    if (names.length === 0 || names.some((n) => n.length === 0)){
      throw new Error("[ERROR] 이름은 빈 값일 수 없음");
    }
  
    for (const n of names) {
      if (n.length < 1 || n.length > 5) {
        throw new Error("[ERROR] 각 이름은 1~5자여야 함");
      }
    }
  }
}


export default App;
