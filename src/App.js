import { Console } from "@woowacourse/mission-utils";

export const input = (message) => Console.readLineAsync(message);
export const output = (message) => Console.print(message);

export const validateEmptyValue = (value) => {
  if (value.trim() === "")
    throw new Error("[ERROR] 빈 문자열이 입력되었습니다.");
};

export const validateMaxLength = (value, maxLength = 100) => {
  if (value.length > maxLength)
    throw new Error("[ERROR] 지정된 길이를 초과했습니다.");
};

export const validateEmptyArray = (array) => {
  if (array.length < 1) throw new Error("[ERROR] 배열이 비어있습니다.");
};

export const validatePositiveInteger = (number) => {
  if (number < 1) throw new Error("[ERROR] 1 이상의 정수를 입력해주세요.");
};

export const validateNumber = (number) => {
  if (isNaN(number)) throw new Error("[ERROR] 숫자를 입력해주세요.");
};

class App {
  async run() {
    try {
    } catch (error) {
      Console.print(`[ERROR] ${error.message}`);
    }
  }
}

export default App;
