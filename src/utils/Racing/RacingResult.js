export function calculateWinner(records) {
	const winnerList = [];
	const maxDistance = Math.max(
		...Object.values(records).map(
			(record) => record.filter((move) => move).length
		)
	);
	Object.entries(records).forEach(([carName, records]) => {
		const moveCount = records.filter((move) => move).length;
		if (moveCount === maxDistance) {
			winnerList.push(carName);
		}
	});
	return winnerList;
}
