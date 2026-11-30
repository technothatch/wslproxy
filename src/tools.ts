import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";
import { startForward, stopForward } from "./ops.js";

export function registerForwardTools(server: McpServer): void {
  server.tool(
    "start_forward",
    "Start a TCP forward from a host port to a target host:port (e.g. a WSL container).",
    { listenPort: z.number(), targetHost: z.string(), targetPort: z.number() },
    async ({ listenPort, targetHost, targetPort }) => {
      const handle = startForward(listenPort, targetHost, targetPort);
      return { content: [{ type: "text", text: `wslproxy: forwarding 0.0.0.0:${handle.listenPort} -> ${handle.targetHost}:${handle.targetPort}` }] };
    },
  );

  server.tool(
    "stop_forward",
    "Stop the active wslproxy forward.",
    async () => {
      stopForward();
      return { content: [{ type: "text", text: "wslproxy: stopped" }] };
    },
  );
}
