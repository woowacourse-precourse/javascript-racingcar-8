export function checkCarValidity(input) {
	_validateCarNameSeparator(input);

	const carNames = input.split(',').filter((name) => name.trim() !== '');

	_validateCarCount(carNames);
	_validateCarNameLength(carNames);

	return carNames;
}

function _validateCarNameLength(carNames) {
	if (carNames.some((carName) => carName.length > 5)) {
		throw new Error('자동차 이름은 5자리 이하로 입력해주세요.');
	}
}

function _validateCarNameSeparator(input) {
	if (!input.includes(',')) {
		throw new Error('자동차 이름은 쉼표(,)로 구분해주세요.');
	}
}

function _validateCarCount(carNames) {
	const carCount = carNames.length;
	if (carCount < 2) {
		throw new Error('자동차는 최소 2대 이상이어야 합니다.');
	}
}
