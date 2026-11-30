import net from "node:net";
import { startForward, stopForward } from "../dist/ops.js";

// End-to-end: forward a local TCP port to a local echo server and verify data flows.
const echo = net.createServer((s) => {
  s.on("data", (d) => s.write(d));
});
await new Promise((res) => echo.listen(0, "127.0.0.1", res));
const addr = echo.address();
 if (!addr || typeof addr.port !== "number") throw new Error("echo server did not start");
 const fwd = startForward(addr.port + 1, "127.0.0.1", addr.port);
 await new Promise((r) => setTimeout(r, 400));

const ok = await new Promise((resolve, reject) => {
  const c = net.connect(addr.port + 1, "127.0.0.1");
  let data = "";
  c.on("connect", () => c.write("ping"));
  c.on("data", (d) => {
    data += d.toString();
    if (data.includes("ping")) {
      c.end();
      resolve(true);
    }
  });
  c.on("error", reject);
});

stopForward();
await new Promise((r) => echo.close(r));

if (!ok) throw new Error("forward failed");
console.log("E2E OK: wslproxy tcp forward works");
