export function catchError(input) {
  const cars = input.split(",").map((name) => name.trim());

  //이름이 없거나 5글자 초과일시
  if (cars.some((car) => car.length == 0 || car.length > 5)) {
    throw new Error("[ERROR]");
  }
}
