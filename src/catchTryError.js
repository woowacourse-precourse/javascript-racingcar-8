export function catchTryError(tryN) {
  if (!Number.isInteger(tryN) || tryN <= 0) {
    throw new Error("[ERROR]");
  }
}
