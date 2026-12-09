class ReplayStorageService {
  public add(id: string, url: string): void {
    const replays = JSON.parse(localStorage.getItem("replays") ?? "[]");

    if (Array.isArray(replays) === false) {
      return localStorage.setItem("replays", JSON.stringify([{ id, url }]));
    }

    localStorage.setItem("replays", JSON.stringify([...replays, { id, url }]));
  }

  public remove(_id: string): void {
    const replays = JSON.parse(localStorage.getItem("replays") ?? "[]");

    if (Array.isArray(replays) === false) {
      return;
    }

    localStorage.setItem("replays", JSON.stringify(replays.filter(({ id }) => id !== _id)));
  }

  public getAll(): { id: string; url: string }[] {
    return JSON.parse(localStorage.getItem("replays") ?? "[]");
  }
}

export const replayStorageService = new ReplayStorageService();
