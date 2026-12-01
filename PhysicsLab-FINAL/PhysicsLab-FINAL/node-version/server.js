const http = require("http"), fs = require("fs"), path = require("path");
const {topics, quiz} = require("./topics");
const ROOT = __dirname, PORT = process.env.PORT || 3000, DB = path.join(ROOT, "scores.json");
const MIME = {".html": "text/html", ".css": "text/css", ".js": "text/javascript"};

const readDB = () => { try { return JSON.parse(fs.readFileSync(DB, "utf8")); } catch (e) { return {}; } };
const send = (res, code, body, type = "application/json") => {
  res.writeHead(code, {"Content-Type": type + "; charset=utf-8"});
  res.end(typeof body === "string" || Buffer.isBuffer(body) ? body : JSON.stringify(body));
};

http.createServer((req, res) => {
  const url = req.url.split("?")[0];

  /* ---- API ---- */
  if (url === "/api/topics") return send(res, 200, topics);
  if (url === "/api/quiz") return send(res, 200, quiz);
  if (url === "/api/stats") {
    if (req.method === "DELETE") { fs.writeFileSync(DB, "{}"); return send(res, 200, {}); }
    return send(res, 200, readDB());
  }
  if (url === "/api/score" && req.method === "POST") {
    let body = "";
    req.on("data", d => { body += d; if (body.length > 1e4) req.destroy(); });
    req.on("end", () => {
      try {
        const {topic, ok} = JSON.parse(body), s = readDB();
        if (!topics.some(t => t.id === topic)) throw new Error("unknown topic");
        s[topic] = s[topic] || {right: 0, wrong: 0};
        s[topic][ok ? "right" : "wrong"]++;
        fs.writeFileSync(DB, JSON.stringify(s));
        send(res, 200, s);
      } catch (e) { send(res, 400, {error: "bad request"}); }
    });
    return;
  }

  /* ---- static files (only these paths are public) ---- */
  const map = {"/": "index.html", "/index.html": "index.html",
               "/vendor/anime.min.js": "node_modules/animejs/lib/anime.min.js"};
  const rel = map[url] || (/^\/(css|js)\/[\w.-]+$/.test(url) ? url.slice(1) : null);
  if (!rel) return send(res, 404, "Not found", "text/plain");
  fs.readFile(path.join(ROOT, rel), (err, data) =>
    err ? send(res, 404, "Not found", "text/plain")
        : send(res, 200, data, MIME[path.extname(rel)] || "text/plain"));
}).listen(PORT, () => console.log("PhysicsLab running at http://localhost:" + PORT));
