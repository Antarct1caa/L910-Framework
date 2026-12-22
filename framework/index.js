import { Application } from './application.js';

export default function createApp() {
  return new Application();
}

export { bodyParser } from './body-parser.js';
export { HttpError } from './errors.js';
