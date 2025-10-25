// 최고점수를 찾아서, 해당 점수에 부합하는 우승자 리스트(배열)를 반환합니다.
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
