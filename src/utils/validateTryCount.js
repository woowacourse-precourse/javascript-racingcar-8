export default function validateTryCount(input) {
  if (isNaN(input))
    throw new Error('[ERROR] 시도 횟수는 숫자여야 합니다.');

  if (Number(input) <= 0)
    throw new Error('[ERROR] 시도 횟수는 1 이상이어야 합니다.');
}
