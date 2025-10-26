import RaceController from './controllers/RaceController.js';
import RaceEngine from './services/RaceEngine.js';

class App {
  async run() {
    const raceEngine = new RaceEngine();
    const raceController = new RaceController(raceEngine);

    await raceController.start();
  }
}

export default App;
