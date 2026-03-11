import { randomUUID } from "crypto";
import { UploadRepository } from "../repositories/upload.repository";
import { UploadError, UploadSubmission } from "../models/upload.models";

export class UploadService {
  constructor(private repo: UploadRepository) {}

  createSubmission(): string {
    const id = randomUUID();

    const initial: UploadSubmission = {
      id,
      status: "PROCESSING",
      progress: 0,
      errors: [],
    };

    this.repo.create(initial);
    return id;
  }

  getStatus(id: string): UploadSubmission | undefined {
    return this.repo.get(id);
  }

  async process(
    submissionId: string,
    file: { originalname: string; buffer: Buffer }
  ): Promise<void> {
    try {
 
      this.repo.update(submissionId, { progress: 25 });


      const name = file.originalname.toLowerCase();
      const isCsv = name.endsWith(".csv");
      const isXlsx = name.endsWith(".xlsx");

      if (!isCsv && !isXlsx) {
        const errors: UploadError[] = [
          { message: "Unsupported file format. Only CSV/XLSX.", code: "UNSUPPORTED_FORMAT" },
        ];
        this.repo.update(submissionId, { status: "ERROR", progress: 100, errors });
        return;
      }

      this.repo.update(submissionId, { progress: 60 });

      this.repo.update(submissionId, { progress: 90 });

      if (!file.buffer || file.buffer.length === 0) {
        const errors: UploadError[] = [{ message: "Empty file.", code: "EMPTY_FILE" }];
        this.repo.update(submissionId, { status: "ERROR", progress: 100, errors });
        return;
      }

      this.repo.update(submissionId, {
        status: "VALIDATED",
        progress: 100,
        errors: [],
        canonicalData: { note: "placeholder canonical data (in-memory only)" },
      });
    } catch (e: any) {
      const errors: UploadError[] = [{ message: e?.message ?? "Unexpected error", code: "UNEXPECTED" }];
      this.repo.update(submissionId, { status: "ERROR", progress: 100, errors });
    }
  }
}