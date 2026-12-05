import { createServer } from './app.js';
import { assets } from './data.js';
createServer(assets).listen(3001, () => console.log('API on 3001'));
