import http from "node:http";
import fs from "fs/promises";
const PORT = 3000;
let tasks = [];
let currId = 1;
function sendJson(res, status, data) {
  res.writeHead(status, { "Content-Type": "application/json; charset=utf-8" });
  res.end(JSON.stringify(data));
}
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

    res.writeHead(200, { "content-type": "text/html" });

    res.end(html);
    return;
  } else if (req.url === "/tasks" && req.method === "GET") {
    sendJson(res, 200, tasks);

    return;
  } else if (req.url === "/tasks" && req.method === "POST") {
    try {
      const { title } = JSON.parse(await readBody(req));
      if (!title || !String(title).trim()) {
        sendJson(res, 400, { error: "Title is required" });
        return;
      }
      const task = { id: currId++, title: String(title.trim()), done: false };

      tasks.push(task);

      sendJson(res, 201, task);
    } catch {
      sendJson(res, 400, { error: "invalid JSON" });
    }
    return;
  }
  const doneMatch = req.url?.match(/^\/tasks\/(\d+)\/done$/);

  if (doneMatch && req.method === "POST") {
    const id = Number(doneMatch[1]);

    const task = tasks.find((t) => t.id === id);

    if (!task) {
      sendJson(res, 404, { error: "not found" });
      return;
    }
    task.done = true;

    sendJson(res, 200, task);
    return;
  }

  const delMatch = req.url?.match(/^\/tasks\/(\d+)$/);

  if (delMatch && req.method === "DELETE") {
    const id = Number(delMatch[1]);

    const before = tasks.length;

    tasks = tasks.filter((t) => t.id !== id);

    if (tasks.length === before) {
      sendJson(res, 404, { error: "not found" });

      return;
    }
    res.writeHead(204);
    res.end();
    return;
  }

  const updateReq = req.url?.match(/^\/tasks\/(\d+)$/);

  if (updateReq && req.method === "PUT") {
    try {
      const id = Number(updateReq[1]);

      const task = tasks.find((t) => t.id === id);

      if (!task) {
        sendJson(res, 404, { error: "Task not found" });
        return;
      }

      const body = JSON.parse(await readBody(req));
      if (!body.title || !String(body.title).trim()) {
        sendJson(res, 400, { error: "Title is required" });
        return;
      }
      task.title = String(body.title).trim();

      sendJson(res, 200, task);
    } catch {
      sendJson(res, 400, { error: "invalid json" });
    }
    return;
  }

  res.writeHead(404, { "content-type": "text/html" });
  res.end(`<h2>Route Not Found<h2/>`);
});

server.listen(PORT, () => {
  console.log(`Server is listening at http://localhost:${PORT}`);
});
