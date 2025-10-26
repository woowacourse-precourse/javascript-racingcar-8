import App from "../src/App.js";
import { MissionUtils } from "@woowacourse/mission-utils";

const mockQuestions = (inputs) => {
  MissionUtils.Console.readLineAsync = jest.fn();

  MissionUtils.Console.readLineAsync.mockImplementation(() => {
    const input = inputs.shift();
    return Promise.resolve(input);
  });
};

const mockRandoms = (numbers) => {
  MissionUtils.Random.pickNumberInRange = jest.fn();

  numbers.reduce((acc, number) => {
    return acc.mockReturnValueOnce(number);
  }, MissionUtils.Random.pickNumberInRange);
};

const getLogSpy = () => {
  const logSpy = jest.spyOn(MissionUtils.Console, "print");
  logSpy.mockClear();
  return logSpy;
};

const runApp = async (inputs, randoms) => {
  const logSpy = getLogSpy();
  mockQuestions([...inputs]);
  mockRandoms([...randoms]);
  const app = new App();
  await app.run();
  return logSpy;
};

const expectLogContains = (logSpy, text) => {
  expect(logSpy).toHaveBeenCalledWith(expect.stringContaining(text));
};

const expectLogsContain = (logSpy, texts) => {
  texts.forEach((text) => expectLogContains(logSpy, text));
};

const expectRoundOutputs = (logSpy, carNames, expectedDistances) => {
  expectedDistances.forEach((distances) => {
    const roundOutputs = carNames.map((name, index) => {
      const dashes = "-".repeat(distances[index]);
      return `${name} : ${dashes}`;
    });
    expectLogsContain(logSpy, roundOutputs);
  });
};

const expectError = async (inputs) => {
  mockQuestions([...inputs]);
  const app = new App();
  await expect(app.run()).rejects.toThrow("[ERROR]");
};

describe("자동차 경주 - 단위 테스트", () => {
  // 자동차 이름 유효성 검사 테스트
  describe("자동차 이름 유효성 검사", () => {
    test.each([
      { input: "pobi,javaji", reason: "5자 초과" },
      { input: "pobi,longlongname", reason: "5자 초과 (긴 이름)" },
    ])(`${reason} 시 예외 발생`, async ({ input }) => {
      await expectError([input, "1"]);
    });

    test.each([
      { input: "pobi,,woni", reason: "빈 문자열" },
      { input: ",pobi,woni", reason: "시작 부분 빈 문자열" },
      { input: "pobi,woni,", reason: "끝 부분 빈 문자열" },
    ])(`${reason} 포함 시 예외 발생`, async ({ input }) => {
      await expectError([input, "1"]);
    });

    test.each([
      { input: "pobi,   ,woni", reason: "공백만 있는 이름" },
      { input: "   ", reason: "모두 공백" },
    ])(`${reason} 시 예외 발생`, async ({ input }) => {
      await expectError([input, "1"]);
    });

    test("자동차 이름 미입력 시 예외 발생", async () => {
      await expectError(["", "1"]);
    });

    test.each([
      { input: "pobi", length: 4 },
      { input: "jun", length: 3 },
      { input: "abcde", length: 5 },
      { input: "a", length: 1 },
    ])(`${length}자 이름(${input})은 정상 처리`, async ({ input }) => {
      const logSpy = await runApp([input, "1"], [4]);
      expectLogContains(logSpy, input);
    });
  });

  // 시도 횟수 입력 유효성 검사 테스트
  describe("시도 횟수 유효성 검사", () => {
    test.each([
      { input: "abc", reason: "문자열" },
      { input: "12a", reason: "숫자+문자 혼합" },
      { input: "!@#", reason: "특수문자" },
    ])(`${reason} 입력 시 예외 발생`, async ({ input }) => {
      await expectError(["pobi,woni", input]);
    });

    test.each([
      { input: "-1", reason: "음수" },
      { input: "-100", reason: "큰 음수" },
    ])(`${reason} 입력 시 예외 발생`, async ({ input }) => {
      await expectError(["pobi,woni", input]);
    });

    test("시도 횟수 빈 문자열 입력 시 예외 발생", async () => {
      await expectError(["pobi,woni", ""]);
    });

    test.each([
      { input: "0", desc: "최소값" },
      { input: "5", desc: "일반값" },
      { input: "100", desc: "큰 값" },
    ])(`${desc}은 정상 처리`, async ({ input }) => {
      const logSpy = await runApp(
        ["pobi", input],
        Array(parseInt(input)).fill(4)
      );
      expectLogContains(logSpy, "최종 우승자");
    });
  });

  // 랜덤 값에 따른 전진/정지 로직 테스트
  describe("전진/정지 로직", () => {
    test.each([
      { random: 4, shouldMove: true, desc: "4" },
      { random: 5, shouldMove: true, desc: "5" },
      { random: 9, shouldMove: true, desc: "9" },
    ])(`랜덤값 ${desc} → 전진`, async ({ random }) => {
      const logSpy = await runApp(["pobi", "1"], [random]);
      expectLogContains(logSpy, "pobi : -");
    });

    test.each([
      { random: 3, desc: "3" },
      { random: 2, desc: "2" },
      { random: 0, desc: "0" },
    ])(`랜덤값 ${desc} → 정지`, async ({ random }) => {
      const logSpy = await runApp(["pobi", "1"], [random]);
      const calls = logSpy.mock.calls.map((call) => call[0]);
      const hasOnlyColon = calls.some((call) => call === "pobi : ");
      expect(hasOnlyColon).toBe(true);
    });

    test("경계값 테스트: 4는 전진, 3은 정지", async () => {
      const logSpy1 = await runApp(["car1", "1"], [4]);
      expectLogContains(logSpy1, "car1 : -");

      const logSpy2 = await runApp(["car2", "1"], [3]);
      const calls = logSpy2.mock.calls.map((call) => call[0]);
      expect(calls.some((call) => call === "car2 : ")).toBe(true);
    });
  });

  // 각 라운드별 실행 결과 출력 테스트
  describe("라운드별 실행 결과 출력", () => {
    test("1라운드 진행 시 각 자동차 상태 출력", async () => {
      const logSpy = await runApp(["pobi,woni", "1"], [4, 3]);
      expectRoundOutputs(logSpy, ["pobi", "woni"], [[1, 0]]);
    });

    test("여러 라운드 진행 시 누적 거리 출력", async () => {
      const logSpy = await runApp(["pobi", "3"], [4, 4, 4]);
      expectRoundOutputs(logSpy, ["pobi"], [[1], [2], [3]]);
    });

    test("각 라운드마다 모든 자동차 출력", async () => {
      const logSpy = await runApp(["car1,car2,car3", "2"], [4, 4, 4, 3, 3, 3]);

      expectRoundOutputs(
        logSpy,
        ["car1", "car2", "car3"],
        [
          [1, 1, 1],
          [1, 1, 1],
        ]
      );

      const calls = logSpy.mock.calls.map((call) => call[0]);
      const car1Calls = calls.filter((call) => call.includes("car1"));
      const car2Calls = calls.filter((call) => call.includes("car2"));
      const car3Calls = calls.filter((call) => call.includes("car3"));

      expect(car1Calls.length).toBeGreaterThanOrEqual(2);
      expect(car2Calls.length).toBeGreaterThanOrEqual(2);
      expect(car3Calls.length).toBeGreaterThanOrEqual(2);
    });
  });

  // 최종 우승자 판별 테스트
  describe("최종 우승자 판별", () => {
    test.each([
      {
        names: "pobi,woni",
        randoms: [4, 3],
        winner: "pobi",
        desc: "단독 우승",
      },
      {
        names: "pobi,woni",
        randoms: [4, 4],
        winner: "pobi, woni",
        desc: "2명 공동 우승",
      },
      {
        names: "pobi,woni,jun",
        randoms: [4, 4, 4],
        winner: "pobi, woni, jun",
        desc: "3명 공동 우승",
      },
    ])(`${desc}: ${winner}`, async ({ names, randoms, winner }) => {
      const logSpy = await runApp([names, "1"], randoms);
      expectLogContains(logSpy, `최종 우승자 : ${winner}`);
    });

    test("모두 정지 시 공동 우승", async () => {
      const logSpy = await runApp(["pobi,woni", "2"], [3, 3, 2, 2]);
      expectLogContains(logSpy, "최종 우승자 : pobi, woni");
    });

    test("일부만 전진 시 가장 많이 전진한 자동차 우승", async () => {
      const logSpy = await runApp(
        ["fast,slow,stop", "3"],
        [4, 4, 3, 5, 3, 2, 6, 4, 1]
      );
      expectLogContains(logSpy, "최종 우승자 : fast");
    });
  });

  // 우승자 출력 형식 테스트
  describe("우승자 출력 형식", () => {
    test("단독 우승자는 이름만 출력", async () => {
      const logSpy = await runApp(["winner", "1"], [4]);
      expectLogContains(logSpy, "최종 우승자 : winner");
    });

    test("공동 우승자는 쉼표로 구분", async () => {
      const logSpy = await runApp(["car1,car2", "1"], [5, 5]);
      expectLogContains(logSpy, "최종 우승자 : car1, car2");
    });

    test("우승자 문구가 정확히 출력됨", async () => {
      const logSpy = await runApp(["pobi", "1"], [4]);
      const calls = logSpy.mock.calls.map((call) => call[0]);
      expect(calls.some((call) => call.startsWith("최종 우승자 : "))).toBe(
        true
      );
    });
  });

  // 추가 케이스
  describe("추가 케이스", () => {
    test("공백 포함 입력도 trim을 통해 정상 동작", async () => {
      const logSpy = await runApp(["pobi , woni", "1"], [4, 4]);
      expectLogContains(logSpy, "최종 우승자");
    });

    test("5자 이름도 정상 처리", async () => {
      const logSpy = await runApp(["abcde,fghij", "1"], [4, 3]);
      expectLogsContain(logSpy, ["abcde : -", "fghij : "]);
    });

    test("많은 자동차(10대)도 정상 처리", async () => {
      const names = Array.from({ length: 10 }, (_, i) => `car${i}`).join(",");
      const randoms = Array(10).fill(4);
      const logSpy = await runApp([names, "1"], randoms);
      expectLogContains(logSpy, "최종 우승자");
    });
  });
});

// 통합 테스트
describe("자동차 경주 - 통합 테스트", () => {
  describe("기본 상황", () => {
    test("기본 예제: 3대 자동차, 5회 시도, 공동 우승", async () => {
      const logSpy = await runApp(
        ["pobi,woni,jun", "5"],
        [4, 3, 4, 5, 4, 5, 6, 4, 6, 7, 4, 7, 8, 4, 8]
      );

      expectLogsContain(logSpy, ["pobi", "woni", "jun"]);

      expectRoundOutputs(
        logSpy,
        ["pobi", "woni", "jun"],
        [
          [1, 0, 1],
          [2, 1, 2],
          [3, 2, 3],
          [4, 3, 4],
          [5, 4, 5],
        ]
      );

      expectLogContains(logSpy, "최종 우승자 : pobi, jun");
    });

    test("2대 자동차, 3회 시도, 단독 우승", async () => {
      const logSpy = await runApp(["pobi,woni", "3"], [4, 3, 4, 3, 3, 3]);

      expectRoundOutputs(
        logSpy,
        ["pobi", "woni"],
        [
          [1, 0],
          [2, 0],
          [2, 0],
        ]
      );

      expectLogContains(logSpy, "최종 우승자 : pobi");
    });

    test("모든 차가 정지하는 경우", async () => {
      const logSpy = await runApp(["pobi,woni", "3"], [0, 0, 1, 1, 2, 2]);

      expectRoundOutputs(
        logSpy,
        ["pobi", "woni"],
        [
          [0, 0],
          [0, 0],
          [0, 0],
        ]
      );
      expectLogContains(logSpy, "최종 우승자 : pobi, woni");
    });

    test("모든 차가 계속 전진하는 경우", async () => {
      const logSpy = await runApp(["pobi,woni", "5"], Array(10).fill(9));

      expectRoundOutputs(
        logSpy,
        ["pobi", "woni"],
        [
          [1, 1],
          [2, 2],
          [3, 3],
          [4, 4],
          [5, 5],
        ]
      );
      expectLogContains(logSpy, "최종 우승자 : pobi, woni");
    });

    test("시도 횟수 0: 실행 결과 없이 바로 공동 우승자 출력", async () => {
      const logSpy = await runApp(["pobi,woni,jun", "0"], []);

      const calls = logSpy.mock.calls.map((call) => call[0]);

      expect(calls.some((call) => call.includes("실행 결과"))).toBe(true);

      const raceOutputs = calls.filter(
        (call) =>
          call.includes("pobi :") ||
          call.includes("woni :") ||
          call.includes("jun :")
      );
      expect(raceOutputs.length).toBe(0);

      expectLogContains(logSpy, "최종 우승자 : pobi, woni, jun");
    });
  });

  describe("전체 플로우 검증", () => {
    test("입력→실행→결과 전체 과정 검증", async () => {
      const logSpy = await runApp(["pobi,woni", "2"], [4, 3, 4, 4]);

      const calls = logSpy.mock.calls.map((call) => call[0]);

      expect(calls.some((call) => call.includes("실행 결과"))).toBe(true);

      expectRoundOutputs(
        logSpy,
        ["pobi", "woni"],
        [
          [1, 0],
          [2, 1],
        ]
      );

      expect(calls.some((call) => call.includes("최종 우승자"))).toBe(true);
    });
  });
});
