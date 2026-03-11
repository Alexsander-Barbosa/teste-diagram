import { CsvParser } from "./csv.parser";
import { XlsxParser } from "./xlsx.parser";
import { FileParser } from "./parser.interface";

export class ParserFactory {
  static getParser(filename: string): FileParser {
    if (filename.endsWith(".csv")) {
      return new CsvParser();
    }

    if (filename.endsWith(".xlsx")) {
      return new XlsxParser();
    }

    throw new Error("Unsupported file format");
  }
}