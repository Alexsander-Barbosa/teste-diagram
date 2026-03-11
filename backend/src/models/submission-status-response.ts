import { SubmissionStatus } from "./submission-status"
import { ValidationError } from "./validation-error"

export interface SubmissionStatusResponse {
  submissionId: string
  status: SubmissionStatus
  progress: number
  errors?: ValidationError[]
}