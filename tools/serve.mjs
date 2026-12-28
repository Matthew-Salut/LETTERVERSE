import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { extname, join, normalize } from "node:path";
const root = process.cwd();
const types = {".html":"text/html",".css":"text/css",".js":"text/javascript",".json":"application/json",".svg":"image/svg+xml",".wav":"audio/wav",".mp3":"audio/mpeg"};
createServer(async (req,res)=>{
  try {
    const pathname = decodeURIComponent(new URL(req.url,"http://localhost").pathname);
    const safe = normalize(pathname).replace(/^(\.\.[/\\])+/, "");
    const file = join(root, safe === "/" ? "index.html" : safe);
    const body = await readFile(file);
    res.writeHead(200, {"Content-Type":types[extname(file)] || "application/octet-stream"});
    res.end(body);
  } catch {
    res.writeHead(404); res.end("Not found");
  }
}).listen(4173, "127.0.0.1", ()=>console.log("LETTERVERSE dev server: http://127.0.0.1:4173"));
