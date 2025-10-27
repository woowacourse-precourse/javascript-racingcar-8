export function checkCountValidity(input) {
	_validateInput(input);

	const tryCount = parseInt(input);
	_validateType(tryCount);
	_validateRange(tryCount);

	return tryCount;
}

function _validateInput(input) {
	if (input.trim() !== input) {
		throw new Error('숫자를 입력해주세요.');
	}

	if (input.includes('.')) {
		throw new Error('숫자를 입력해주세요.');
	}
}

function _validateType(tryCount) {
	if (isNaN(tryCount)) {
		throw new Error('숫자를 입력해주세요.');
	}
}

function _validateRange(tryCount) {
	if (tryCount <= 0) {
		throw new Error('최소 1회 이상 시도해주세요.');
	}
}
