import express, { Request, Response, NextFunction } from "express";
import dotenv from "dotenv";

import meRoutes from "./routes/me.routes";
import uploadsRoutes from "./routes/uploads.routes";

dotenv.config();

const app = express();

app.use(express.json());

app.get("/health", (_req: Request, res: Response) => {
  return res.status(200).json({ status: "ok" });
});

app.use("/me", meRoutes);
app.use("/", uploadsRoutes); 

app.use((err: any, _req: Request, res: Response, next: NextFunction) => {
  if (err?.name === "UnauthorizedError") {
    return res.status(401).json({
      message: "Unauthorized",
      detail: err.message,
    });
  }
  return next(err);
});

app.use((err: any, _req: Request, res: Response, _next: NextFunction) => {
  console.error(err);
  return res.status(500).json({
    message: "Internal Server Error",
  });
});

const PORT = Number(process.env.PORT) || 3000;

app.listen(PORT, () => {
  console.log(`Backend running at http://localhost:${PORT}`);
});

app.get("/", (_req, res) => {
  res.json({
    message: "Backend API running",
  });
});