/**
 * parseNameWithVerify() 는
 * 경주에 참여할 자동차 이름을 입력하는 순서에 입력된 이름들과 쉼표(,)로 이루어진 문자열을 입력으로 받아,
 * 형식에 맞는 입력이 들어왔는지 검증하고, 파싱하는 함수입니다.
 * 형식에 맞다면, 입력된 이름들을 Array의 형태로 반환하고,
 * 형식에 맞지 않다면, 맞지 않은 이유가 적힌 에러 메세지와 함께 에러 발생 후 중단됩니다.
 * 
 * @param {String} input 
 * @returns {Array} names 
 */
export function parseNameWithVerify(input) {
  let sbName = '';
  let charArr = input.split('');
  let errorCharSet = new Set();
  let names = [];

  for (let i = 0; i<charArr.length; i++) {
    if (charArr[i] === ',') {
      names.push(sbName);
      sbName = '';
    } else if ((charArr[i] >= 'a' && charArr[i] <= 'z') || 
               (charArr[i] >= 'A' && charArr[i] <= 'Z')) {
      sbName += charArr[i];
    } else {
      errorCharSet.add(charArr[i]);
    }
  }
    
  if (sbName) names.push(sbName);
  if (!names.length) throw new Error('[ERROR] 한 글자 이상의 이름을 입력해주세요.');

  if (errorCharSet.size) {
    let errorChars = Array.from(errorCharSet)

    throw new Error(
      '[ERROR] 허용하지 않는 문자가 존재합니다.' +
      `(허용하지 않는 문자: "${errorChars.join('", "')}")`
    );
  }
  
  let nameSet = new Set();
  let overlapNameSet = new Set();

  for (let name of names) {
    if (name.length > 5)
      throw new Error('[ERROR] 5글자 이하의 이름을 입력해주세요.');
    
    if (!name)
      throw new Error('[ERROR] 한 글자 이상의 이름을 입력해주세요.');
    
    if (nameSet.has(name)) overlapNameSet.add(name);
    else nameSet.add(name);
  }
  
  if (overlapNameSet.size) {
    const overlapNames = Array.from(overlapNameSet);

    throw new Error(
      '[ERROR] 중복되지 않는 이름을 입력해주세요.' +
      `(중복된 이름: "${overlapNames.join('", "')}")`)
  }
    
  return names;
}
