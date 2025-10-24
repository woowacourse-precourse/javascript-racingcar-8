export function catchError(input) {
  const cars = input.split(",").map((name) => name.trim());
  if (cars.some((car) => car.length > 5)) {
    throw new Error("[ERROR]");
  }
}
