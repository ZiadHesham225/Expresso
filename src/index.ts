import { Application } from './application.js';
import { json } from './middlewares/json.middleware.js';
function expresso() {
  return new Application();
}
expresso.json = json;

export default expresso;
