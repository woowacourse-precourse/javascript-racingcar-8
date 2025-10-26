class WinnerCalculator {
  calculate(record) {
    const maxScore = Math.max(...record.map((item) => item.value));
    const winners = [];
    record.map((item) => {
      if (item.value === maxScore) {
        winners.push(item);
      }
    });
    return winners;
  }
}
export default WinnerCalculator;
