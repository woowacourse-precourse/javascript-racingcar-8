export function parseNameWithVerify(input) {

    let sbName = "";
    let errorChar = "";
    let names = [];

    for (let c of input) {
        if (c == ",") {
            names.push(sbName);
            sbName = "";
        } else if ((c >= "a" && c <= "z") || (c>= "A" && c<="Z")){
            sbName += c;
        } else {
            errorChar += "'"+c+"', ";
        }
    }
    
    if (sbName != "") names.push(sbName);

    if (errorChar != "") throw new Error("[ERROR] 허용하지 않는 문자가 존재합니다. (허용하지 않는 문자: "+errorChar.slice(0,errorChar.length-2)+")");
    if (names.length == 0) throw new Error("[ERROR] 한 글자 이상의 이름을 입력해주세요.");

    let nameSet = new Set();
    let overlapName = "";

    for (let name of names) {
        if (name.length > 5) throw new Error("[ERROR] 5글자 이하의 이름을 입력해주세요.");
        else if (name == "") throw new Error("[ERROR] 한 글자 이상의 이름을 입력해주세요.");
        else if (nameSet.has(name)) {
            overlapName += name+", "
        }
        else nameSet.add(name);
    }
    if (overlapName != "") throw new Error("[ERROR] 중복되지 않는 이름을 입력해주세요. (중복된 이름: "+overlapName.slice(0,overlapName.length-2)+")")
    
    return names;
}

export function parseNumberWithVerify(inputNum) {
}