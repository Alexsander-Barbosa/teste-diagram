export interface TemplateColumn {
    rawColumnName: string;
    canonicalKey: string;
    isSectionHook?: boolean;
  }
  
  export interface TemplateSheet {
    sheetName: string;     
    columns: TemplateColumn[]; 
  }
  
  export interface TemplateSchema {
    id: string;
    sheets: TemplateSheet[];   
  }