class Format {
  static progressLine(name, position) {
    let progressBar = "";
    let step = 0;
    while (step < position) {
      progressBar += "-";
      step += 1;
    }
    return `${name} : ${progressBar}`;
  }
}

export default Format;
