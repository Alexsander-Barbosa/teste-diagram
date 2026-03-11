export type TabularData = {
  headers: string[];
  records: Record<string, any>[];
};

export type KeyValueData = Record<string, string>;

export type SheetRows = Record<string, Record<string, any>[]>;

export interface WorkbookData {
  sheets: SheetRows;
}

export interface FileParser {
  parse(buffer: Buffer): Promise<WorkbookData>;
}