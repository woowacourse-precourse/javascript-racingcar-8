import { Console } from "@woowacourse/mission-utils";

export function printResult(snapshots) {
  Console.print("실행 결과");
  snapshots.forEach((lines) => {
    lines.forEach((l) => Console.print(l));
    Console.print("");
  });
}

export function printWinner(winner) {
  Console.print(`최종 우승자 : ${winner.joint(", ")}`);
}

export function printError(message) {
  Console.print(message);
}
