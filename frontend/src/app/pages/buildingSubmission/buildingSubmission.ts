import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { throwError, timeout } from 'rxjs';

interface FormQuestion {
  id: string;
  label: string;
  type: 'text' | 'number' | 'select' | 'email' | 'textarea';
  placeholder?: string;
  required: boolean;
  options?: string[]; // For select type
  gridColumn?: 'full' | 'half' | 'third'; // Layout control
  value: string | number;
}

interface FormStep {
  stepNumber: number;
  title: string;
  questions: FormQuestion[];
}

@Component({
  selector: 'buildingSubmission',
  templateUrl: './buildingSubmission.html',
  styleUrls: ['./buildingSubmission.scss'],
  imports:  [CommonModule, FormsModule]
})
export class BuildingSub implements OnInit {

    
  currentStep: number = 1;
  totalSteps: number = 4;

  // Easily configurable form steps with questions
  formSteps: FormStep[] = [
    {
      stepNumber: 1,
      title: 'Building Information',
      questions: [
        {
          id: 'building',
          label: 'Building Name',
          type: 'text',
          placeholder: 'Enter building name',
          required: true,
          gridColumn: 'full',
          value: ''
        },
        {
          id: 'floor',
          label: 'Floors',
          type: 'number',
          placeholder: 'Enter number of floors',
          required: true,
          gridColumn: 'half',
          value: ''
        },
        {
          id: 'occupants',
          label: 'Number of Occupants',
          type: 'number',
          placeholder: 'Enter occupant count',
          required: true,
          gridColumn: 'half',
          value: ''
        },
        {
          id: 'daily_footfall',
          label: 'Daily Footfall',
          type: 'number',
          placeholder: 'Enter daily footfall count',
          required: true,
          gridColumn: 'half',
          value: ''
        },
        {
          id: 'building_area',
          label: 'Building Area (sq ft)',
          type: 'number',
          placeholder: 'Enter building area in square feet',
          required: true,
          gridColumn: 'half',
          value: ''
        }
      ]
    },
    {
      stepNumber: 2,
      title: 'Review & Submit',
      questions: []
    }
  ];

  constructor(private router: Router) {}

  ngOnInit(): void {
    this.totalSteps = this.formSteps.length;
  }

  get currentFormStep(): FormStep {
    return this.formSteps.find(step => step.stepNumber === this.currentStep) || this.formSteps[0];
  }

  get isFirstStep(): boolean {
    return this.currentStep === 1;
  }

  get isLastStep(): boolean {
    return this.currentStep === this.totalSteps;
  }

  get allFormData(): FormQuestion[] {
    return this.formSteps.flatMap(step => step.questions);
  }

  nextStep(): void {
    if (this.currentStep < this.totalSteps) {
      this.currentStep++;
    }
  }

  previousStep(): void {
    if (this.currentStep > 1) {
      this.currentStep--;
    }
  }

  submitData(): void {
    const formData: { [key: string]: string | number } = {};
    
    this.formSteps.forEach(step => {
      step.questions.forEach(question => {
        formData[question.id] = question.value;
      });
    });

    console.log('Submitted data:', formData);
    // Add your submission logic here
    alert('Data submitted successfully!');

    setTimeout(() => {
        this.router.navigate(['/']);
    }, 500);
  }

  goToDashboard(): void {
    this.router.navigate(['/']);
  }

  // Method to dynamically add a question to a specific step
  addQuestion(stepNumber: number, question: FormQuestion): void {
    const step = this.formSteps.find(s => s.stepNumber === stepNumber);
    if (step) {
      step.questions.push(question);
    }
  }

  // Method to remove a question from a specific step
  removeQuestion(stepNumber: number, questionId: string): void {
    const step = this.formSteps.find(s => s.stepNumber === stepNumber);
    if (step) {
      step.questions = step.questions.filter(q => q.id !== questionId);
    }
  }

  // Method to add a new step
  addStep(title: string, questions: FormQuestion[] = []): void {
    const newStepNumber = this.formSteps.length + 1;
    this.formSteps.push({
      stepNumber: newStepNumber,
      title,
      questions
    });
    this.totalSteps = this.formSteps.length;
  }

    isCurrentStepValid(): boolean {
    // return this.currentFormStep.questions.every(question => {
    //     if (!question.required) return true;

    //     return question.value !== null &&
    //         question.value !== undefined &&
    //         question.value !== '';
    //     });
    return true;
    }

}
