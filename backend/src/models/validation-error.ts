export interface ValidationError {
    code: string
    message: string
    field?: string
    row?: number
    value?: string
}
  
export interface ValidationReport {
    errors: ValidationError[]
    errorCount: number
    hasErrors: boolean
}