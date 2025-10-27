class Car {
    constructor(name) {
        this.validateName(name);
        this.name = name;
        this.position = 0;
    }

    move(forward) {
        if (forward) this.position += 1;
    }

    validateName(name) {
        if (!name || name.trim() === "") {
            throw new Error("[ERROR] 자동차 이름은 빈 문자열일 수 없습니다.");
        }

        if (name.length > 5) {
            throw new Error("[ERROR] 자동차 이름은 5자 이하만 가능합니다.");
        }
    }
}

export default Car;