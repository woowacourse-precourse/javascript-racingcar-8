import Car from "./Car.js";

class CarArray {
  carArray;

  constructor(nameArray) {
    this.carArray = nameArray.map((name) => new Car(name));
  }

  moveCarArray(randomNumberArray) {
    this.carArray.forEach((car, index) => {
      car.move(randomNumberArray[index]);
    });
  }

  getCarArray() {
    return this.carArray;
  }

  getMaxDashCount() {
    return Math.max(...this.carArray.map((car) => car.getDashCount()));
  }

  findWinners() {
    const maxDashCount = this.getMaxDashCount();
    return this.carArray.filter((car) => car.getDashCount() === maxDashCount);
  }
}

export default CarArray;
