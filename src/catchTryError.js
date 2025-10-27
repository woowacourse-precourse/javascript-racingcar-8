export function catchTryError(tryN) {
  const TRYNUM = Number(tryN);

  if (!Number.isInteger(TRYNUM) || TRYNUM <= 0) {
    throw new Error("[ERROR]");
  }
}
