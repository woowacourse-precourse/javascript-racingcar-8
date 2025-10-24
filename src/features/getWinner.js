/**
 * 1. 자동차별 점수 목록에서 최고 점수를 찾음
 * 2. 최고 점수를 받은 자동차(우승자)의 이름을 추출하여 배열에 넣음
 * 3. 우승자 이름 배열을 반환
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
