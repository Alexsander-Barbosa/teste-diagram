export type UploadStatus = "PROCESSING" | "VALIDATED" | "ERROR";

export type UploadError = {
  message: string;
  code?: string;
  row?: number;
  field?: string;
};

export type UploadSubmission = {
  id: string;
  status: UploadStatus;
  progress: number; // 0..100
  errors: UploadError[];
  // Só preencher quando VALIDATED (e mesmo assim, aqui é memória, NÃO é DB adapter)
  canonicalData?: unknown;
};