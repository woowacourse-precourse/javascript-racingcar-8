export const validateNames = (input) => {
    if (!input.includes(",")) {
        throw new Error("[ERROR] 자동차 이름은 쉼표(,)로 구분해야 합니다.");
    }
    const names = input.split(",").map((name) => name.trim());

    names.forEach((name) => {
        if (name.length === 0 || name.length > 5) {
            throw new Error("[ERROR] 자동차 이름은 1자 이상 5자 이하만 가능합니다.");
        }
    });

    return names;
};

export const validateTryCount = (input) => {
    const count = Number(input);
    if (isNaN(count) || count <= 0) {
        throw new Error("[ERROR] 시도 횟수는 양의 정수여야 합니다.");
    }
    return count;
};
