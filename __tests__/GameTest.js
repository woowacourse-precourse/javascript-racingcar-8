import Car from "../src/Car.js";
import { getWinners, outputWinners } from "../src/App.js";
import { MissionUtils } from "@woowacourse/mission-utils";

const mockQuestions = (inputs) => {
  MissionUtils.Console.readLineAsync = jest.fn();

  MissionUtils.Console.readLineAsync.mockImplementation(() => {
    const input = inputs.shift();
    return Promise.resolve(input);
  });
};

const getLogSpy = () => {
  const logSpy = jest.spyOn(MissionUtils.Console, "print");
  logSpy.mockClear();
  return logSpy;
};

describe("경주 테스트", () => {
  test("경주가 종료되면 가장 큰 전진 횟수를 가진 자동차를 선별한다. (동점 허용)", () => {
    // given
    const cars = [new Car("pobi"), new Car("jun")];

    // pobi는 2번 전진, jun은 1번 전진
    cars[0].move(4);
    cars[0].move(4);
    cars[1].move(4);

    // when
    const winners = getWinners(cars);

    // then
    expect(winners.map((car) => car.getStatus())).toEqual(["pobi : --"]);
  });

  test("최종 우승자를 출력한다.", () => {
    // given
    const cars = [new Car("pobi"), new Car("jun")];
    const logSpy = getLogSpy();

    // pobi는 2번 전진, jun은 1번 전진
    cars[0].move(4);
    cars[0].move(4);
    cars[1].move(4);

    // when
    const winners = getWinners(cars);
    outputWinners(winners);

    // then
    expect(logSpy).toHaveBeenCalledWith("\n최종 우승자 : pobi");
  });
});
