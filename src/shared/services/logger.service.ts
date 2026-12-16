type LoggerLevel = "debug" | "verbose" | "warn" | "error" | "silent";

const LOGGER_LEVELS: Record<LoggerLevel, number> = {
  debug: 0,
  verbose: 1,
  warn: 2,
  error: 3,
  silent: 4,
};

export class LoggerService {
  public readonly level: number;
  public readonly name: string;

  constructor(name: string) {
    this.name = name;

    const configuredLevel = import.meta.env.VITE_LOG_LEVEL as LoggerLevel | undefined;

    this.level = LOGGER_LEVELS[configuredLevel ?? "debug"] ?? LOGGER_LEVELS.debug;
  }

  public success(...messages: unknown[]): void {
    this.log("log", 1, "SUCCESS", messages);
  }

  public error(...messages: unknown[]): void {
    this.log("error", 3, "ERROR", messages);
  }

  public warn(...messages: unknown[]): void {
    this.log("warn", 2, "WARN", messages);
  }

  public debug(...messages: unknown[]): void {
    this.log("debug", 0, "DEBUG", messages);
  }

  public verbose(...messages: unknown[]): void {
    this.log("log", 1, "VERBOSE", messages);
  }

  private log(method: "log" | "error" | "warn" | "debug", level: number, label: string, messages: unknown[]): void {
    if (level < this.level) return;

    console[method](`[${label}] [${this.name}]`, ...messages);
  }
}
