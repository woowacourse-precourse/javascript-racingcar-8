/**
 * @param {*} carList - Object / key: 차 이름, value: 전진 점수
 * @feature  '우승자'목록이 들어있는 배열을 반환 함
 */
export const getWinner = (carList) => {
  const carScores = Object.values(carList);
  const winnerScore = Math.max(...carScores);
  const winners = [];
  for (const key in carList) {
    if (carList[key] === winnerScore) {
      winners.push(key);
    }
  }
  return winners;
};
