export class Car{
  static totalCars = 0;

  constructor(name){
    this.name = name;
    this.position = 0;
    Car.totalCars+=1;
  }

  move(){
    this.position+=1;
  }

  static getTotalCars(){
    return Car.totalCars;
  }
}

export default Car;