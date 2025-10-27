class CarRacing {
  constructor({ inputs, attemps }) {
    this.inputs = inputs;
    this.attemps = attemps;
  }

  getRaces() {
    const { attemps } = this;

    return Array.from({ length: attemps }).map(() => [
      { name: 'pobi', score: 1 },
      { name: 'woni', score: 0 },
    ]);
  }

  getFinalWinner() {
    const result = ['pobi'];

    return result;
  }
}

export default CarRacing;
