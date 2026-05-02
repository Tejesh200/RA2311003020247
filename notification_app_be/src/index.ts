import express, { Request, Response } from "express";
import cors from "cors";
import { Log } from "logging_middleware";

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

app.get("/", async (req: Request, res: Response) => {
  await Log("backend", "info", "route", "Received request on root route");
  res.json({ message: "Hello from Notification App Backend!" });
});

app.get("/error", async (req: Request, res: Response) => {
  await Log("backend", "error", "handler", "received string, expected bool");
  res.status(400).json({ error: "Bad Request" });
});

app.get("/db-error", async (req: Request, res: Response) => {
  await Log("backend", "fatal", "db", "Critical database connection failure.");
  res.status(500).json({ error: "Internal Server Error" });
});

app.get("/cache", async (req: Request, res: Response) => {
  await Log("backend", "debug", "cache", "Cache miss for user preferences");
  res.json({ status: "Cache checked" });
});

app.listen(PORT, async () => {
  console.log(`Server is running on port ${PORT}`);
  await Log("backend", "info", "service", `Notification backend service started on port ${PORT}`);
});
