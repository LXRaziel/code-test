import app from './app';
import { normalizePort, onError, onListening } from './middleware';

const port = normalizePort(process.env.PORT || '3000');
app.set('port', port);

const server = app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});

server.on('error', onError);
server.on('listening', onListening);
