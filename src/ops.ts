import { createServer, connect, type Server } from "node:net";

export interface ForwardHandle {
  listenPort: number;
  targetHost: string;
  targetPort: number;
  server: Server;
}

let active: ForwardHandle | null = null;

/** Start a TCP forward from listenPort to targetHost:targetPort. */
export function startForward(listenPort: number, targetHost: string, targetPort: number): ForwardHandle {
  if (active) {
    throw new Error(`wslproxy: forward already active on port ${active.listenPort}`);
  }
  const server = createServer((socket) => {
    const upstream = connect({ host: targetHost, port: targetPort });
    socket.pipe(upstream);
    upstream.pipe(socket);
    upstream.on("close", () => socket.end());
    socket.on("close", () => upstream.destroy());
  });
  const handle: ForwardHandle = { listenPort, targetHost, targetPort, server };
  server.listen(listenPort, "0.0.0.0", () => {
    active = handle;
  });
  return handle;
}

/** Stop the active forward. */
export function stopForward(): void {
  if (active) {
    active.server.close();
    active = null;
  }
}
