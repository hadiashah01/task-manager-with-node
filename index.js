import http from "node:http";
const PORT = 3000;
const server = http.createServer((req, res) => {
  if (req.url === "/" && req.method === "GET") {
    res.end("Home Page");
    return;
  } else if (req.url === "/tasks" && req.method === "GET") {
    res.writeHead(200, { "content-type": "application/json" });
    res.end(JSON.stringify({ msg: "all tasks" }));
    return;
  } else if (req.url === "/tasks" && req.method === "POST") {
    res.writeHead(201, { "content-type": "application/json" });
    res.end(JSON.stringify({ msg: "create task" }));
    return;
  }

  res.writeHead(200, { "content-type": "text/html" });
  res.end(`<h2>Hello There! <h2/>`);
});

server.listen(PORT, () => {
  console.log(`Server is listening at http://localhost:${PORT}`);
});
