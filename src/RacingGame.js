import { Console, Random } from "@woowacourse/mission-utils";

class RacingGame {
  runRace(carsList, attemptsNumber) {
    const carPositions = this.initializeCarPositions(carsList);
    Console.print("\n실행 결과");
    
    for(let attempt = 0; attempt < attemptsNumber; attempt++){
      this.moveCars(carPositions);
      this.printCurrentPositions(carsList, carPositions);
    }
    
    return carPositions;
  }

  initializeCarPositions(carsList) {
    return carsList.map(() => 0);
  }

  moveCars(carPositions) {
    for(let i = 0; i < carPositions.length; i++){
      if(this.shouldMove()){
        carPositions[i]++;
      }
    }
  }

  shouldMove() {
    const randomNumber = Random.pickNumberInRange(0, 9);
    return randomNumber >= 4;
  }

  printCurrentPositions(carsList, carPositions) {
    for(let i = 0; i < carsList.length; i++){
      const position = this.createPositionString(carPositions[i]);
      Console.print(`${carsList[i]} : ${position}`);
    }
    Console.print("");
  }

  createPositionString(position) {
    return "-".repeat(position);
  }

  determineWinners(carsList, carPositions) {
    const maxPosition = this.findMaxPosition(carPositions);
    return this.findWinners(carsList, carPositions, maxPosition);
  }

  findMaxPosition(carPositions) {
    return Math.max(...carPositions);
  }

  findWinners(carsList, carPositions, maxPosition) {
    const winners = [];
    for(let i = 0; i < carsList.length; i++){
      if(carPositions[i] === maxPosition){
        winners.push(carsList[i]);
      }
    }
    return winners;
  }

  resultWinners(winners) {
    const winnerString = winners.join(", ");
    Console.print(`최종 우승자 : ${winnerString}`);
  }
}

export default RacingGame;
