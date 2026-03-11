import { CanonicalRecord } from "./canonical-record";

export interface SubmissionMeta {
    templateId: string
    templateVersion?: string
  
    buildingName?: string
    companyCount?: number
  
    extra?: Record<string, string | number | boolean>
  }
  
  export interface CanonicalSubmission {
    meta: SubmissionMeta
    records: CanonicalRecord[]
  }