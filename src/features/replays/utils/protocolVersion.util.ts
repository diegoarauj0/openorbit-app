export type ProtocolCompatibilityStatus = "compatible" | "patch-diff" | "minor-diff" | "major-diff";

export type ProtocolCompatibilityDirection = "same" | "app-ahead" | "server-ahead";

export type ProtocolCompatibilityResult = {
  status: ProtocolCompatibilityStatus;
  direction: ProtocolCompatibilityDirection;
  appVersion: string;
  serverVersion: string;
};

const handledProtocolCompatibilityKeys = new Set<string>();

export function buildProtocolCompatibilityKey(replayId: string, result: ProtocolCompatibilityResult): string {
  return `${replayId}:${result.status}:${result.direction}:${result.appVersion}:${result.serverVersion}`;
}

export function shouldNotifyProtocolCompatibility(key: string): boolean {
  if (handledProtocolCompatibilityKeys.has(key)) return false;
  handledProtocolCompatibilityKeys.add(key);
  return true;
}

function parseVersion(version: string): [number, number, number] {
  const [majorRaw = "0", minorRaw = "0", patchRaw = "0"] = version.trim().split(".");
  const major = Number(majorRaw);
  const minor = Number(minorRaw);
  const patch = Number(patchRaw);

  return [Number.isFinite(major) ? major : 0, Number.isFinite(minor) ? minor : 0, Number.isFinite(patch) ? patch : 0];
}

export function compareProtocolVersion(appVersion: string, serverVersion: string): ProtocolCompatibilityResult {
  const [appMajor, appMinor, appPatch] = parseVersion(appVersion);
  const [serverMajor, serverMinor, serverPatch] = parseVersion(serverVersion);

  if (appMajor !== serverMajor) {
    return {
      status: "major-diff",
      direction: serverMajor > appMajor ? "server-ahead" : "app-ahead",
      appVersion,
      serverVersion,
    };
  }

  if (appMinor !== serverMinor) {
    return {
      status: "minor-diff",
      direction: serverMinor > appMinor ? "server-ahead" : "app-ahead",
      appVersion,
      serverVersion,
    };
  }

  if (appPatch !== serverPatch) {
    return {
      status: "patch-diff",
      direction: "same",
      appVersion,
      serverVersion,
    };
  }

  return {
    status: "compatible",
    direction: "same",
    appVersion,
    serverVersion,
  };
}
