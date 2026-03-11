import { parse } from "csv-parse/sync";
import { FileParser, WorkbookData } from "./parser.interface";

export class CsvParser implements FileParser {
  async parse(buffer: Buffer): Promise<WorkbookData> {
    const text = buffer.toString("utf-8");

    const rows: string[][] = parse(text, {
      skip_empty_lines: true,
      relax_quotes: true,
      relax_column_count: true,
    }) as string[][];

    const cleanRows = rows
      .map((r) => r.map((c) => (c ?? "").toString().trim()))
      .filter((r) => r.length >= 2 && r[0] !== "");

    const records = cleanRows.map((r) => ({
      colA: r[0],
      colB: r[1],
    }));

    return {
      sheets: {
        Sheet1: records,
      },
    };
  }
}