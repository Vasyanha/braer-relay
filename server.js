const http = require('http');
const Gun = require('gun');

const server = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8' });
  res.end('BRAER Relay Server Active');
});

Gun({ web: server });

const port = process.env.PORT || 8080;
server.listen(port, () => {
  console.log('BRAER Relay running on port ' + port);
});
