# wslproxy

**TCP port forwarding between Windows host and WSL for AI agents and CLIs.**

When an agent or tool on the Windows side needs to reach a service running in WSL (container, dev server, database), there was no first-class forwarding tool.

`wslproxy` starts a TCP forward from a host port to a target host:port (e.g. a WSL container).

## Install

```bash
npm install -g @technothatch/wslproxy
```

## MCP tools

- `start_forward` — start a forward `0.0.0.0:<listenPort> -> <targetHost>:<targetPort>`.
- `stop_forward` — stop the active forward.

## CLI

```bash
wslproxy forward <listenPort> <targetHost> <targetPort>
wslproxy stop
```

## Development

```bash
npm install
npm run build
npm test
npm run test:e2e
```

## License

MIT
