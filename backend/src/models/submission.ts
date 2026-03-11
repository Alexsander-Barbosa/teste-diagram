import { SubmissionStatus } from "./submission-status"
import { ValidationError } from "./validation-error"
import { CanonicalRecord } from "./canonical-record"

export interface Submission {
    id: string
    templateId: string
  
    status: SubmissionStatus
    progress: number
  
    errors?: ValidationError[]
    data?: CanonicalRecord[]
  }