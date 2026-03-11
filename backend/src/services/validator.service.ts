import { CanonicalRecord } from "../models/canonical-record";
import { ValidationError, ValidationReport } from "../models/validation-error";

type TemplateRules = {
  // Campos obrigatórios dentro de record.data (ex: ["buildingName", "unitNumber"])
  requiredFields?: string[];

  // Tipos esperados por campo (ex: { areaM2: "number", active: "boolean" })
  expectedTypes?: Record<string, "string" | "number" | "boolean">;

  // Validadores de formato por campo (ex: email, uuid, etc.)
  formats?: Record<string, "email" | "uuid">;
};

export class ValidatorService {
  validate(records: CanonicalRecord[], rules?: TemplateRules): ValidationReport {
    const errors: ValidationError[] = [];

    // 0) Arquivo vazio
    if (!records || records.length === 0) {
      errors.push({
        code: "EMPTY_FILE",
        message: "O arquivo não contém registros para validação.",
      });
      return this.toReport(errors);
    }

    // 1) Obrigatórios mínimos do CanonicalRecord
    for (const r of records) {
      // naturalId obrigatório
      if (!r.naturalId || r.naturalId.trim().length === 0) {
        errors.push({
          code: "REQUIRED_MISSING",
          message: "Campo obrigatório ausente: naturalId.",
          field: "naturalId",
          row: r.source?.row,
          value: r.naturalId ?? "",
        });
      }

      // data obrigatório
      if (!r.data || typeof r.data !== "object") {
        errors.push({
          code: "TYPE_INVALID",
          message: "Campo 'data' inválido: esperado objeto.",
          field: "data",
          row: r.source?.row,
        });
        continue;
      }

      // 2) Campos obrigatórios por template (se rules.requiredFields vier)
      if (rules?.requiredFields?.length) {
        for (const field of rules.requiredFields) {
          const v = (r.data as any)[field];
          if (
            v === undefined ||
            v === null ||
            (typeof v === "string" && v.trim() === "")
          ) {
            errors.push({
              code: "REQUIRED_MISSING",
              message: `Campo obrigatório ausente: ${field}.`,
              field,
              row: r.source?.row,
            });
          }
        }
      }

      // 3) Tipos esperados por template (se rules.expectedTypes vier)
      if (rules?.expectedTypes) {
        for (const [field, expected] of Object.entries(rules.expectedTypes)) {
          const v = (r.data as any)[field];
          if (v === undefined || v === null) continue; // se não é required, ok

          const ok =
            (expected === "string" && typeof v === "string") ||
            (expected === "number" &&
              typeof v === "number" &&
              Number.isFinite(v)) ||
            (expected === "boolean" && typeof v === "boolean");

          if (!ok) {
            errors.push({
              code: "TYPE_INVALID",
              message: `Tipo inválido no campo ${field}: esperado ${expected}.`,
              field,
              row: r.source?.row,
              value: String(v),
            });
          }
        }
      }

      // 4) Formatos básicos (se rules.formats vier)
      if (rules?.formats) {
        for (const [field, fmt] of Object.entries(rules.formats)) {
          const v = (r.data as any)[field];
          if (v === undefined || v === null) continue;
          if (typeof v !== "string") continue;

          if (fmt === "email" && !isValidEmail(v)) {
            errors.push({
              code: "FORMAT_INVALID",
              message: `Formato inválido no campo ${field}: esperado e-mail.`,
              field,
              row: r.source?.row,
              value: v,
            });
          }

          if (fmt === "uuid" && !isValidUuid(v)) {
            errors.push({
              code: "FORMAT_INVALID",
              message: `Formato inválido no campo ${field}: esperado UUID.`,
              field,
              row: r.source?.row,
              value: v,
            });
          }
        }
      }

      // 5) Caracteres inválidos (em qualquer string dentro de data)
      for (const [field, v] of Object.entries(r.data)) {
        if (typeof v !== "string") continue;

        if (containsInvalidChars(v)) {
          errors.push({
            code: "INVALID_CHARS",
            message: `Caracteres inválidos detectados no campo ${field}.`,
            field,
            row: r.source?.row,
            value: sanitizePreview(v),
          });
        }
      }
    }

    // 6) Duplicatas/conflitos por naturalId
    // - DUPLICATE: naturalId repetido
    // - CONFLICT: mesmo naturalId, mas data diferente
    const byId = new Map<string, CanonicalRecord[]>();
    for (const r of records) {
      const id = (r.naturalId ?? "").trim();
      if (!id) continue;
      if (!byId.has(id)) byId.set(id, []);
      byId.get(id)!.push(r);
    }

    for (const [id, list] of byId.entries()) {
      if (list.length <= 1) continue;

      // Duplicata
      for (const r of list) {
        errors.push({
          code: "DUPLICATE",
          message: `Registro duplicado para naturalId=${id}.`,
          field: "naturalId",
          row: r.source?.row,
          value: id,
        });
      }

      // Conflito: data divergente
      const normalized = list.map((r) => stableStringify(r.data));
      const first = normalized[0];
      const hasConflict = normalized.some((x) => x !== first);
      if (hasConflict) {
        // marca conflito em todas as linhas envolvidas
        for (const r of list) {
          errors.push({
            code: "CONFLICT",
            message: `Conflito de dados: naturalId=${id} aparece com conteúdo divergente.`,
            field: "naturalId",
            row: r.source?.row,
            value: id,
          });
        }
      }
    }

    return this.toReport(errors);
  }

  private toReport(errors: ValidationError[]): ValidationReport {
    const errorCount = errors.length;
    return {
      errors,
      errorCount,
      hasErrors: errorCount > 0,
    };
  }
}

/** Helpers */

function containsInvalidChars(s: string): boolean {
  // Bloqueia caracteres de controle, exceto \n \r \t
  for (let i = 0; i < s.length; i++) {
    const code = s.charCodeAt(i);
    const isControl = code < 32;
    const allowed = code === 9 || code === 10 || code === 13; // \t, \n, \r
    if (isControl && !allowed) return true;
  }
  return false;
}

function sanitizePreview(s: string): string {
  // evita vazar strings enormes
  const trimmed = s.length > 80 ? s.slice(0, 80) + "…" : s;
  return trimmed.replace(/\s+/g, " ").trim();
}

function stableStringify(obj: unknown): string {
  // JSON stringify determinístico (ordena chaves) para comparar "data"
  return JSON.stringify(sortObject(obj));
}

function sortObject(value: any): any {
  if (Array.isArray(value)) return value.map(sortObject);
  if (value && typeof value === "object") {
    const out: Record<string, any> = {};
    for (const key of Object.keys(value).sort()) {
      out[key] = sortObject(value[key]);
    }
    return out;
  }
  return value;
}

function isValidEmail(s: string): boolean {
  // simples e suficiente pro escopo
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s);
}

function isValidUuid(s: string): boolean {
  return /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(
    s
  );
}