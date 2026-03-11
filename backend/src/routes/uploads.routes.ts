import { Router } from "express";
import multer from "multer";
import { UploadService } from "../services/upload.service";
import { InMemoryUploadRepository } from "../repositories/inmemory-upload.repository";

const router = Router();
const upload = multer();

const repo = new InMemoryUploadRepository();
const service = new UploadService(repo);

router.post("/uploads", upload.single("file"), async (req, res) => {
  const id = service.createSubmission();

  service.process(id, (req as any).file);

  res.status(202).json({ submissionId: id });
});

router.get("/uploads/:id/status", (req, res) => {
  const status = service.getStatus(req.params.id);

  if (!status) {
    return res.status(404).json({ message: "Submission not found" });
  }

  res.json(status);
});

export default router;