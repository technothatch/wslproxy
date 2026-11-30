import { describe, it, expect, vi, beforeEach } from "vitest";

const createServerMock = vi.fn();
const connectMock = vi.fn();

vi.mock("node:net", () => ({
  createServer: (...args: unknown[]) => createServerMock(...args),
  connect: (...args: unknown[]) => connectMock(...args),
}));

import { startForward, stopForward } from "../src/ops.js";

function makeFakeServer() {
  const handle: Record<string, unknown> = {
    listen: (_p: number, _h: string, cb: () => void) => cb(),
    close: vi.fn(),
  };
  return handle as never;
}

describe("wslproxy ops", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    stopForward();
  });

  it("startForward creates a server on the listen port", () => {
    createServerMock.mockReturnValue(makeFakeServer());
    const handle = startForward(45999, "127.0.0.1", 8080);
    expect(handle.listenPort).toBe(45999);
    expect(handle.targetPort).toBe(8080);
  });

  it("startForward throws when a forward is already active", () => {
    createServerMock.mockReturnValue(makeFakeServer());
    startForward(46001, "127.0.0.1", 8080);
    expect(() => startForward(46002, "127.0.0.1", 8080)).toThrow(/already active/);
  });

  it("stopForward clears the active handle", () => {
    const server = makeFakeServer();
    createServerMock.mockReturnValue(server);
    startForward(46003, "127.0.0.1", 8080);
    stopForward();
    expect((server as { close: ReturnType<typeof vi.fn> }).close).toHaveBeenCalled();
  });
});
