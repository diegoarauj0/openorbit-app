import type { InterfaceReplayServerInfo } from "../types/replayServer.type";

class ReplayServerService {
  public async getServerInfo(replayUrl: string): Promise<InterfaceReplayServerInfo> {
    const url = this.buildServerInfoUrl(replayUrl);
    const response = await fetch(url, { method: "GET" });

    if (!response.ok) {
      throw new Error(`Failed to fetch replay server info: ${response.status}`);
    }

    return (await response.json()) as InterfaceReplayServerInfo;
  }

  public buildServerInfoUrl(replayUrl: string): string {
    const url = new URL(replayUrl);

    url.protocol = url.protocol === "wss:" ? "https:" : "http:";
    url.pathname = "/server";
    url.search = "";
    url.hash = "";

    return url.toString();
  }
}

export const replayServerService = new ReplayServerService();
