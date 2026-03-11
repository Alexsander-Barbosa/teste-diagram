import { ParserFactory } from "./parser.factory";
import { WorkbookData } from "./parser.interface";

export class IngestionService {
  async ingest(file: { buffer: Buffer; originalname: string }): Promise<WorkbookData> {
    const parser = ParserFactory.getParser(file.originalname);
    const workbook = await parser.parse(file.buffer);

    return this.normalizeWorkbook(workbook);
  }

  private normalizeWorkbook(workbook: WorkbookData): WorkbookData {
    const normalizedSheets: Record<string, Record<string, any>[]> = {};

    for (const [sheetName, rows] of Object.entries(workbook.sheets ?? {})) {
      normalizedSheets[sheetName.trim()] = Array.isArray(rows)
        ? rows.map((row) => this.cleanRow(row))
        : [];
    }

    return {
      sheets: normalizedSheets,
    };
  }

  private cleanRow(row: Record<string, any>): Record<string, any> {
    const cleaned: Record<string, any> = {};

    for (const [key, value] of Object.entries(row)) {
      const cleanKey = String(key).trim();
      cleaned[cleanKey] = this.cleanCell(value);
    }

    return cleaned;
  }

  private cleanCell(value: any): any {
    if (value === null || value === undefined) return "";
    if (typeof value === "string") return value.trim();
    return value;
  }
}