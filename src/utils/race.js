import { MissionUtils } from "@woowacourse/mission-utils";

/**
 * racing() 는
 * 자동차 경주에 참여할 이름들을 배열의 형태로, 경주가 실행될 총 횟수를 정수의 형태로 입력받아,
 * 경주의 마지막 결과를 배열의 형태로 반환하는 함수.
 * 
 * 경주가 실행될 총 횟수만큼 0~9 범위의 숫자를 각각 배열의 형태로 저장하고,
 * 경주가 실행되는 동안, 각 턴의 결과를 출력함.
 * 
 * @param {Array} names 
 * @param {Number} count 
 * @returns {Array} final
 */
export function racing(names, count) {
  const Console = MissionUtils.Console;
  const Random = MissionUtils.Random;

  // 무작위 숫자들을 저장할, 입력받은 이름들 갯수와 총 실행될 횟수만큼의 크기를 갖는 배열 생성.
  let randomList = Array.from({length: names.length},() => Array(count).fill(null));

  for (let j = 0; j < names.length; j++) {
    for (let i = 0; i < count; i++) {
      const x = Random.pickNumberInRange(0, 9);
      randomList[j][i] = x;
    }
  }

  // 턴마다 경주가 실행된 결과를 저장해둘 배열.
  let resultAtTime = Array(names.length).fill('');

  for (let i = 0; i < names.length; i++) {
    resultAtTime[i] += names[i];
    resultAtTime[i] += ' : '
  }

  for (let i = 0; i < count; i++) {
    for (let j = 0; j < names.length; j++) {
      if (randomList[j][i] >= 4) resultAtTime[j] += '-';
    }

    Console.print(resultAtTime.join('\n'));
    Console.print('');
  }

  let final = resultAtTime;

  return final;
}

/**
 * getWinner() 는
 * 자동차 경주의 마지막 실행 결과를 Array 형태로 받아,
 * 가장 멀리 간 경주 참가자를 String 형태로 반환하는 함수입니다.
 * 
 * @param {Array} params 
 * @returns {String} 
 */
export function getWinner(params) {
  let max = 0;
  let winner = [];

  for (let i = 0; i < params.length; i++) {
    let target = params[i].split(' : ');
    const cnt = target[1].length;

    if (cnt > max) {
      max = cnt;
      winner = [target[0]]
    } else if (cnt == max) {
      winner.push(target[0])
    }
  }

  let winnerNames = winner.join(', ');

  return winnerNames;
}
