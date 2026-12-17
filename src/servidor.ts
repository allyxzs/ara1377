import { createServer } from "node:http";
import { archive, demoRecords } from "./core.ts";
import { PAGE } from "./pagina.ts";

export function handler(req: any, res: any): void {
  const send = (code: number, type: string, body: string) => {
    res.writeHead(code, { "Content-Type": type }); res.end(body);
  };
  if (req.method === "GET" && req.url === "/api/health") {
    send(200, "application/json", JSON.stringify({ ok: true, agente: "ara1377", porta: 13770 }));
  } else if (req.method === "GET" && req.url === "/api/demo") {
    send(200, "application/json", JSON.stringify(archive(demoRecords())));
  } else if (req.method === "POST" && req.url === "/api/archive") {
    let body = "";
    req.on("data", (c: any) => { body += c; });
    req.on("end", () => {
      try {
        const data = JSON.parse(body);
        send(200, "application/json", JSON.stringify(archive(data.records)));
      } catch (e: any) {
        send(400, "application/json", JSON.stringify({ error: String(e.message ?? e) }));
      }
    });
  } else if (req.method === "GET" && (req.url === "/" || req.url === "/index.html")) {
    send(200, "text/html; charset=utf-8", PAGE);
  } else {
    send(404, "application/json", JSON.stringify({ error: "not found" }));
  }
}
export function serve(): void {
  console.log("ARA 1377 Folklore Archive at http://127.0.0.1:13770");
  createServer(handler).listen(13770, "127.0.0.1");
}
