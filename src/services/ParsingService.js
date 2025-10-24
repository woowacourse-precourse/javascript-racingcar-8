class ParsingService {
  parseAttemptCount(input) {
    if (typeof input !== 'string') return ''; // or throw new Error(...)
    return input.trim();
  }

  parseCarNames(input) {
    if (typeof input !== 'string') return []; // or throw new Error(...)
    return input.split(',').map((item) => item.trim());
  }
}

export default ParsingService;
