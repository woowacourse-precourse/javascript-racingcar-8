class ParsingService {
  parseAttemptCount(input) {
    if (typeof input !== 'string') return ''; // or throw new Error(...)
    return input.trim();
  }
}

export default ParsingService;
