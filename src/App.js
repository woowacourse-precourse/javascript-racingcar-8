class App {
  async run() {

  }
  carNameSplitter(carNames) { 
    const cars = carNames.split(",");
    for (const car of cars) { 
      if (car.length > 5) { 
        throw new Error("[ERROR] 자동차 이름은 5자 이하만 가능합니다.");
      }
    }
    return cars;
  }
}

export default App;
