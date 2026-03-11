import { CanonicalRecord } from "./canonical-record";
import { TemplatesCatalog } from "./templates-registry";

export type ParsedExcelData = Record<string, Record<string, any>[]>; 

export function standardize(parsedData: ParsedExcelData, templateId: string): CanonicalRecord[] {
  const template = TemplatesCatalog[templateId];

  if (!template) {
    throw new Error(`Template com ID '${templateId}' não encontrado no catálogo.`);
  }

  const canonicalRecords: CanonicalRecord[] = [];

  for (const sheetConfig of template.sheets) {
    
    const rawRows = parsedData[sheetConfig.sheetName];

    if (!rawRows || rawRows.length === 0) continue;

    for (let rowIndex = 0; rowIndex < rawRows.length; rowIndex++) {
      const rawRow = rawRows[rowIndex];
      const cleanData: Record<string, unknown> = {};
      
      for (const colConfig of sheetConfig.columns) {
        const cellValue = rawRow[colConfig.rawColumnName];

        if (cellValue !== undefined && cellValue !== null && cellValue !== "") {
          
          cleanData[colConfig.canonicalKey] = cellValue;
          
          if (colConfig.isSectionHook) {
             cleanData["_sectionHook"] = cellValue; 
          }
        }
      }

      if (Object.keys(cleanData).length > 0) {
        canonicalRecords.push({
          naturalId: `${templateId}-${sheetConfig.sheetName}-${rowIndex}`,
          data: cleanData,
          source: {
            sheet: sheetConfig.sheetName,
            row: rowIndex + 2 // 
          }
        });
      }
    }
  }

  return canonicalRecords;
}