import http from "node:http";
import fs from "fs/promises";
const PORT = 3000;
let tasks = [];
let currId = 1;

async function readBody(req) {
  let body = "";
  for await (const chunks of req) {
    body += chunks;
  }
  return body;
}
const server = http.createServer(async (req, res) => {
  if (req.url === "/" && req.method === "GET") {
    const html = await fs.readFile("index.html", "utf-8");
    res.end(html);
    return;
  } else if (req.url === "/tasks" && req.method === "GET") {
    res.writeHead(200, { "content-type": "application/json" });
    res.end(JSON.stringify(tasks));
    return;
  } else if (req.url === "/tasks" && req.method === "POST") {
    res.writeHead(201, { "content-type": "application/json" });
    const { title } = JSON.parse(await readBody(req));
    const task = { id: currId++, title: String(title.trim()), done: false };
    tasks.push(task);
    res.end(JSON.stringify(task));
    return;
  }

  res.writeHead(200, { "content-type": "text/html" });
  res.end(`<h2>Hello There! <h2/>`);
});

server.listen(PORT, () => {
  console.log(`Server is listening at http://localhost:${PORT}`);
});
