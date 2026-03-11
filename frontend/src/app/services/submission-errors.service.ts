import { Injectable } from '@angular/core';

/* Tipos de status da linha */
export type ErrorStatus = 'error' | 'fixed';

/* Estrutura de cada erro retornado pelo backend */
export interface SubmissionError {
  line: number;
  company: string;
  field: string;
  fieldType: 'neutral' | 'danger';
  message: string;
  correctedValue: string;
  status: ErrorStatus;
}

@Injectable({
  providedIn: 'root'
})
export class SubmissionErrorsService {

  /* Armazena os erros temporariamente */
  private errors: SubmissionError[] = [];

  /* Salva erros recebidos do backend */
  setErrors(errors: SubmissionError[]): void {
    this.errors = errors;
  }

  /* Retorna erros para a tela de correção */
  getErrors(): SubmissionError[] {
    return this.errors;
  }

  /* Limpa os erros após correção */
  clearErrors(): void {
    this.errors = [];
  }

  /* Verifica se existem erros */
  hasErrors(): boolean {
    return this.errors.length > 0;
  }

}