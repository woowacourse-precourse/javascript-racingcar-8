export class RacingGame {
  #cars;
  #attempts;

  constructor(nameLine, attemptLine) {
    const names = this.#pareNames(nameLine);
    this.#cars = names.map((name) => ({ name, post: 0 }));
    this.#attempts = 0;
  }

  #pareNames(nameLine) {
    const raw = (nameLine ?? "").trim();
    if (raw === "") {
      throw new Error("[ERROR] 자동차 이름이 비어 있습니다.");
    }

    const parts = raw.split(",").map((s) => s.trim());
    if (parts.length === 0) {
      throw new Error("[ERROR] 자동차 이름이 비어 있습니다.");
    }

    for (const p of parts) {
      if (p === "") {
        throw new Error("[ERROR] 빈 이름은 허용되지 않습니다.");
      }
      if (p.length > 5) {
        throw new Error("[ERROR] 자동차 이름은 5자 이하여야 합니다.");
      }
    }

    return parts;
  }
}
