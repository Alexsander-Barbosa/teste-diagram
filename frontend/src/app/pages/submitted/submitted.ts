import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Navbar } from '../../shared/components/navbar/navbar';
import {
  SubmissionError,
  SubmissionErrorsService
} from '../../services/submission-errors.service';

@Component({
  selector: 'app-submitted-errors',
  standalone: true,
  imports: [CommonModule, FormsModule, Navbar],
  templateUrl: './submitted.html',
  styleUrl: './submitted.scss'
})
export class SubmittedErrorsComponent implements OnInit {
  errors: SubmissionError[] = [];

  constructor(
    private submissionErrorsService: SubmissionErrorsService,
    private router: Router
  ) {}

  ngOnInit(): void {
  this.errors = this.submissionErrorsService.getErrors();

  if (!this.errors.length) {
    this.errors = [
      {
        line: 12,
        company: 'TechVista Solutions',
        field: 'Industry',
        fieldType: 'neutral',
        message: "The 'Industry' field cannot be empty",
        correctedValue: '',
        status: 'error'
      },
      {
        line: 27,
        company: 'GreenLeaf Consulting',
        field: 'Email',
        fieldType: 'danger',
        message: 'Invalid email format',
        correctedValue: '',
        status: 'error'
      }
    ];
  }
}

  get errorCount(): number {
    return this.errors.filter(e => e.status === 'error').length;
  }

  markRowStatus(row: SubmissionError): void {
    const hasValue = row.correctedValue.trim().length > 0;
    row.status = hasValue ? 'fixed' : 'error';
  }

  submitCorrections(): void {
    const unresolved = this.errors.filter(e => e.correctedValue.trim() === '');

    if (unresolved.length > 0) {
      alert('Please fill in all corrected values before submitting.');
      return;
    }

    alert('Corrected data submitted successfully.');
    this.submissionErrorsService.clearErrors();
    this.router.navigate(['/dashboard']);
  }

  goBack(): void {
    this.router.navigate(['/dashboard']);
  }
}