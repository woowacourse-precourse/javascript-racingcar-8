export const getWinner = (carList) => {
  //방법 1. 순회하면서, 최고값을 업데이트하면서 우승자 추려내기 --> 우승자가 여러명일수 있어서 패스.
  //방법 2. 점수에서 Math.max로 우승자 추려내고, 해당 인덱스 찾아서 우승자 목록 반환하기 --> 이것도 우승자가 여러명일수 있어서 패스 및 변형 -> 객체 순회하며 목록에 push하는거로 변경..
  const carScores = Object.values(carList);
  const winnerScore = Math.max(...carScores);
  const winners = [];
  for (const key in carList) {
    if (carList[key] === winnerScore) {
      winners.push(key);
    }
  }
  console.log(winners);
  return winners;
};
// const ex = { carName: 2, carName2: 4, carName22: 4, carName3: 3 };
// getWinner(ex);

// 여러 메소드를 꿰고 있지 않을때, 비효율적인 방법으로 구현하게 되는 경우가 있습니다.
// 지피티에게 다른 좋은 구현 방법을 물어봐서 여러 더 좋은 선택지를 알아낼수는 있는데
// 이렇게 금방 답을 얻을 경우 금방 휘발되는것 같습니다.
// 다들 어떻게 학습하시는지..
