const http = require('http');
const Gun = require('gun');

const server = http.createServer((req, res) => {
  if (Gun.serve(req, res)) return;
  res.writeHead(200, {
    'Content-Type': 'text/plain',
    'Access-Control-Allow-Origin': '*'
  });
  res.end('BRAER Relay Server Active');
});

const port = process.env.PORT || 8765;
server.listen(port, () => {
  console.log('BRAER Relay running on port ' + port);
});

Gun({ web: server });
