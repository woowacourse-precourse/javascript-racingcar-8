export default function validateCarNames(input) {
  if (!input || input.trim() === '')
    throw new Error('[ERROR] 자동차 이름을 입력하지 않았습니다.');

  const names = input.split(',').map(name => name.trim());

  if (names.some(name => name === ''))
    throw new Error('[ERROR] 자동차 이름에 빈 항목이 있습니다.');

  if (names.some(name => name.length > 5))
    throw new Error('[ERROR] 자동차 이름은 5자 이하만 가능합니다.');

  const nameSet = new Set(names);
  if (nameSet.size !== names.length)
    throw new Error('[ERROR] 중복된 자동차 이름이 존재합니다.');

  return names;
}
