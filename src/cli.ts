import { startForward, stopForward } from "./ops.js";

async function main(): Promise<void> {
  const args = process.argv.slice(2);
  if (args[0] === "forward") {
    const listenPort = Number(args[1]);
    const targetHost = args[2] ?? "127.0.0.1";
    const targetPort = Number(args[3]);
    const handle = startForward(listenPort, targetHost, targetPort);
    process.stdout.write(`wslproxy: forwarding 0.0.0.0:${handle.listenPort} -> ${handle.targetHost}:${handle.targetPort}\n`);
  } else if (args[0] === "stop") {
    stopForward();
    process.stdout.write("wslproxy: stopped\n");
  } else {
    console.error("usage: wslproxy forward <listenPort> <targetHost> <targetPort> | wslproxy stop");
    process.exit(2);
  }
}

main().catch((err) => {
  console.error("wslproxy:", err);
  process.exit(1);
});
