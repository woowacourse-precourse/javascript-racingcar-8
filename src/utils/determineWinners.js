function determineWinners(cars) {
  let winnersAdvances = 0;
  for (const car of cars) {
    if (car.advances > winnersAdvances) {
      winnersAdvances = car.advances;
    }
  }

  const winners = [];
  for (const car of cars) {
    if (car.advances === winnersAdvances) {
      winners.push(car.name);
    }
  }

  return winners;
}

export default determineWinners;
