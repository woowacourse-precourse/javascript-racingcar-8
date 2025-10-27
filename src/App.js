import { Console, MissionUtils } from "@woowacourse/mission-utils";

export class App {
  async run() {
    try {
      const PLAYER_INPUT = await Console.readLineAsync(
        "경주할 자동차 이름을 입력하세요.(이름은 쉼표(,) 기준으로 구분)\n"
      );
      const PARSED_INPUT = this.parseInput(PLAYER_INPUT);
      const VALIDATED_NAME = this.validateNameAll(PLAYER_INPUT, PARSED_INPUT);
      const PLAY_COUNT_INPUT = await Console.readLineAsync(
        "시도할 횟수는 몇 회인가요?(최대 10회 가능)\n"
      );
      const VALIDATED_COUNT = this.validateCountAll(PLAY_COUNT_INPUT);
      const REGISTERED_PLAYER = this.registerPlayer(VALIDATED_NAME);
      const PLAY_RESULT = this.playRace(VALIDATED_COUNT, REGISTERED_PLAYER);
      const MAX_RANK = this.convertToScore(PLAY_RESULT);
      const MAX_PLAYER = this.calcRank(MAX_RANK);
      const RESULT = this.winnerList(MAX_PLAYER);
      Console.print(`최종 우승자 : ${RESULT}`);
    } catch (err) {
      Console.print(err.message);
      throw err;
    }
  }
  parseInput(PLAYER_INPUT) {
    const INPUT_SPLIT = PLAYER_INPUT.split(",");
    return INPUT_SPLIT;
  }
  vaildateNamePattern(PLAYER_INPUT) {
    const REGEX_INPUT = /^[0-9a-zA-Z,]+$/;
    if (!REGEX_INPUT.test(PLAYER_INPUT)) {
      throw new Error(`[ERROR] 이름은 구분자를 사용한 영어,숫자만 가능합니다.`);
    } else {
      return PLAYER_INPUT;
    }
  }
  vaildateNameLength(PARSED_INPUT) {
    for (let i = 0; i < PARSED_INPUT.length; i++) {
      if (PARSED_INPUT[i].length > 5) {
        throw new Error(`[ERROR] 이름은 5자 이내로 설정해주세요.`);
      }
    }
    return PARSED_INPUT;
  }
  validateNameDuplicate(valiedInput) {
    let inputCheck = new Set();
    for (let value of valiedInput) {
      if (inputCheck.has(value)) {
        throw new Error(`[ERROR] 이름이 중복되었습니다.`);
      }
      inputCheck.add(value);
    }
    return valiedInput;
  }
  validateNameAll(PLAYER_INPUT, PARSED_INPUT) {
    this.vaildateNamePattern(PLAYER_INPUT);
    let valiedInput = this.vaildateNameLength(PARSED_INPUT);
    valiedInput = this.validateNameDuplicate(valiedInput);
    return valiedInput;
  }
  validateIsNum(PLAY_COUNT_INPUT) {
    let convertNum = Number(PLAY_COUNT_INPUT);
    if (isNaN(convertNum) || !Number.isInteger(convertNum)) {
      throw new Error(`[ERROR] 정수만 입력해주세요.`);
    } else return convertNum;
  }
  validateNumRange(num) {
    if (num >= 11 || num < 1) {
      throw new Error(
        `[ERROR] 경주 횟수는 최소 1회부터 최대 10회 까지 가능합니다.`
      );
    } else return num;
  }
  validateNumBlank(PLAY_COUNT_INPUT) {
    if (!PLAY_COUNT_INPUT || PLAY_COUNT_INPUT.trim() === "") {
      throw new Error(`[ERROR] 경주 횟수를 입력해주세요.`);
    } else return PLAY_COUNT_INPUT;
  }
  validateCountAll(PLAY_COUNT_INPUT) {
    let num = this.validateNumBlank(PLAY_COUNT_INPUT);
    num = this.validateIsNum(num);
    num = this.validateNumRange(num);
    return num;
  }
  registerPlayer(VALIDATED_NAME) {
    let runnerList = [];
    for (let i = 0; i < VALIDATED_NAME.length; i++) {
      runnerList.push({ user: VALIDATED_NAME[i], randomNum: "", score: 0 });
    }
    return runnerList;
  }
  playRandom(REGISTERED_PLAYER) {
    REGISTERED_PLAYER.map((player, i) => {
      let rolledNumber = MissionUtils.Random.pickNumberInRange(0, 9);
      if (rolledNumber >= 4) {
        player.randomNum += "-";
      }
      Console.print(`${player.user} : ${player.randomNum}`);
    });
    Console.print("\n");
    return REGISTERED_PLAYER;
  }
  playRace(VALIDATED_COUNT, REGISTERED_PLAYER) {
    let playResult;
    for (let i = 0; i < VALIDATED_COUNT; i++) {
      playResult = this.playRandom(REGISTERED_PLAYER);
    }
    return playResult;
  }
  convertToScore(PLAY_RESULT) {
    PLAY_RESULT.forEach((player) => {
      player.score = player.randomNum.length;
    });
    return PLAY_RESULT;
  }
  calcRank(MAX_RANK) {
    const GET_MAX_SCORE = Math.max(...MAX_RANK.map((player) => player.score));
    const GET_MAX_PLAYER = MAX_RANK.filter(
      (player) => player.score === GET_MAX_SCORE
    );
    return GET_MAX_PLAYER;
  }
  winnerList(MAX_PLAYER) {
    const WINNER = MAX_PLAYER.map((player) => player.user).join(", ");
    return WINNER;
  }
}
export default App;
