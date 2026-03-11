import * as XLSX from "xlsx";
import { FileParser, WorkbookData } from "./parser.interface";

export class XlsxParser implements FileParser {
  async parse(buffer: Buffer): Promise<WorkbookData> {
    const workbook = XLSX.read(buffer, { type: "buffer" });

    const sheets: Record<string, Record<string, any>[]> = {};

    for (const sheetName of workbook.SheetNames) {
      const sheet = workbook.Sheets[sheetName];

      const rows = XLSX.utils.sheet_to_json(sheet, { header: 1 }) as any[][];

      const cleanRows = rows
        .map((r) => [r?.[0], r?.[1]].map((c) => (c ?? "").toString().trim()))
        .filter((r) => r[0] !== "" && r[1] !== "");

      const records = cleanRows.map((r) => ({
        colA: r[0],
        colB: r[1],
      }));

      sheets[sheetName] = records;
    }

    return { sheets };
  }
}