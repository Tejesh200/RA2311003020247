export type LogStack = "backend" | "frontend";
export type LogLevel = "debug" | "info" | "warn" | "error" | "fatal";

const backendOnlyPackages = [
  "cache", "controller", "cron_job", "db", "domain", 
  "handler", "repository", "route", "service"
] as const;

const frontendOnlyPackages = [
  "api", "component", "hook", "page", "state", "style"
] as const;

const bothPackages = [
  "auth", "config", "middleware", "utils"
] as const;

export type BackendPackage = typeof backendOnlyPackages[number] | typeof bothPackages[number];
export type FrontendPackage = typeof frontendOnlyPackages[number] | typeof bothPackages[number];
export type LogPackage = BackendPackage | FrontendPackage;

const API_URL = "http://20.207.122.201/evaluation-service/logs";

export async function Log(
  stack: LogStack,
  level: LogLevel,
  pkg: LogPackage,
  message: string
): Promise<void> {
  // Validate stack
  if (stack !== "backend" && stack !== "frontend") {
    console.warn(`Invalid stack provided to logger: ${stack}`);
    return;
  }

  // Validate level
  const validLevels = ["debug", "info", "warn", "error", "fatal"];
  if (!validLevels.includes(level)) {
    console.warn(`Invalid level provided to logger: ${level}`);
    return;
  }

  // Validate package based on stack
  let validPackages: readonly string[] = [];
  if (stack === "backend") {
    validPackages = [...backendOnlyPackages, ...bothPackages];
  } else if (stack === "frontend") {
    validPackages = [...frontendOnlyPackages, ...bothPackages];
  }

  if (!validPackages.includes(pkg)) {
    console.warn(`Invalid package '${pkg}' for stack '${stack}'`);
    return;
  }

  try {
    const response = await fetch(API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        stack,
        level,
        package: pkg,
        message,
      }),
    });

    if (!response.ok) {
      console.warn(`Logger failed to send log to server: ${response.status} ${response.statusText}`);
    } else {
      // In a real application, you might not want to log the success of logging, 
      // but for debugging this integration it could be helpful to log it locally.
      const data = await response.json();
      console.log("Log sent successfully:", data);
    }
  } catch (error) {
    console.error("Logger encountered an error while sending log:", error);
  }
}
