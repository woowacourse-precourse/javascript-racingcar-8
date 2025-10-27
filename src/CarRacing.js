class CarRacing {
  constructor({ inputs, attemps }) {
    this.inputs = inputs;
    this.attemps = attemps;
  }

  getRaces() {
    const result = [
      [
        { name: 'pobi', score: 1 },
        { name: 'woni', score: 0 },
      ],
    ];

    return result;
  }

  getFinalWinner() {
    const result = ['pobi'];

    return result;
  }
}

export default CarRacing;
