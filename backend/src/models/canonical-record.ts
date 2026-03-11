export interface CanonicalRecord {
    naturalId: string
    data: Record<string, unknown>
    source: {
      row: number
      sheet?: string
    }
}