export function validateNames(memberList) {
    if (!memberList.length) {
        throw new Error('[ERROR] 자동차 이름이 입력되지 않았습니다.');
    }
    memberList.forEach((name) => {
        if (!name || name.length > 5) {
            throw new Error('[ERROR] 자동차 이름은 1자 이상 5자 이하만 가능합니다.');
        }
    });
}

export function validateAttemptCount(attemptCount) {
    if (!/^\d+$/.test(attemptCount) || Number(attemptCount) < 1) {
        throw new Error('[ERROR] 시도 횟수는 1 이상의 숫자여야 합니다.');
    }
}
