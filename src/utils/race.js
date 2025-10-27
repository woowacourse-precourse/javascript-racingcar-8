import { MissionUtils } from "@woowacourse/mission-utils";

/**
 * racing() 는
 * 자동차 경주에 참여할 이름들을 배열의 형태로, 경주가 실행될 총 횟수를 정수의 형태로 입력받아,
 * 경주의 마지막 결과를 배열의 형태로 반환하는 함수.
 * 경주가 실행되는 동안, 각 턴의 결과를 출력함.
 * 
 * @param {Array} names 
 * @param {Number} count 
 * @returns {Array} final
 */
export function racing(names, count) {
  const Console = MissionUtils.Console;
  const Random = MissionUtils.Random;

  // 턴마다 경주가 실행된 결과를 저장해둘 배열.
  let resultAtTime = Array(names.length).fill('');

  for (let i = 0; i < names.length; i++) {
    resultAtTime[i] += names[i];
    resultAtTime[i] += ' : '
  }

  for (let i = 0; i < count; i++) {
    updateTurn(resultAtTime);
    Console.print(resultAtTime.join('\n'));
    Console.print('');
  }

  let final = resultAtTime;

  return final;
}

/**
 * updateTurn() 는
 * 현재 경주 현황을 배열의 형태로 입력 받아,
 * 경주 현황을 턴마다 업데이트하는 함수입니다.
 * 
 * @param {Array} state 
 */
function updateTurn(state) {
  const len = state.length;
  const Random = MissionUtils.Random;

  for (let j = 0; j < len; j++) {
    const x = Random.pickNumberInRange(0, 9);
    if (x >= 4) state[j] += '-';
  }

  return;
}

/**
 * getWinner() 는
 * 자동차 경주의 마지막 실행 결과를 Array 형태로 받아,
 * 가장 멀리 간 경주 참가자를 String 형태로 반환하는 함수입니다.
 * 
 * @param {Array} params 
 * @returns {String} winnerNames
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
