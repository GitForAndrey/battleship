import { httpServer } from "./src/http_server/index.js";
import { startSocketServer } from "./src/websocket_server/index.js";

const HTTP_PORT = 8081;
const WEBSOCKET_PORT = 3000;

console.log(`Start static http server at http://localhost:${HTTP_PORT}`);
httpServer.listen(HTTP_PORT);

console.log(`Start websocket server at ws://localhost:${WEBSOCKET_PORT}`);
startSocketServer(WEBSOCKET_PORT);