import { UploadSubmission } from "../models/upload.models";

export interface UploadRepository {
  create(submission: UploadSubmission): void;
  get(id: string): UploadSubmission | undefined;
  update(id: string, patch: Partial<UploadSubmission>): void;
}