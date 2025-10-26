import { MissionUtils, Console } from "@woowacourse/mission-utils";

export const input = (message) => Console.readLineAsync(message);
export const output = (message) => Console.print(message);

export const getRandomValue = () => MissionUtils.Random.pickNumberInRange(0, 9);
