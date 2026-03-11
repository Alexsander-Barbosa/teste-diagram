import { UploadSubmission } from "../models/upload.models";
import { UploadRepository } from "./upload.repository";

export class InMemoryUploadRepository implements UploadRepository {
  private store = new Map<string, UploadSubmission>();

  create(submission: UploadSubmission): void {
    this.store.set(submission.id, submission);
  }

  get(id: string): UploadSubmission | undefined {
    return this.store.get(id);
  }

  update(id: string, patch: Partial<UploadSubmission>): void {
    const cur = this.store.get(id);
    if (!cur) return;

    const next: UploadSubmission = { ...cur, ...patch };

    /**
     * Regra do requisito:
     * Se o processamento/validação falhar, marcar ERROR e NÃO manter
     * dados "validados" (canonicalData) na submissão.
     */
    if (patch.status === "ERROR") {
      delete (next as any).canonicalData;
    }

    this.store.set(id, next);
  }
}