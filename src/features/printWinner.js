import { Console } from "@woowacourse/mission-utils";

export const printWinner = (winner) => {
  const winnerStr = winner.join(", ");
  Console.print(`최종 우승자 : ${winnerStr}`);
};
