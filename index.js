import http from "node:http";
const PORT = 3000;
const server = http.createServer((req, res) => {
  res.writeHead(200, { "content-type": "text/html" });
  res.end(`<h2>Hello There! <h2/>`);
});

server.listen(PORT, () => {
  console.log(`Server is listening at http://localhost:${PORT}`);
});
