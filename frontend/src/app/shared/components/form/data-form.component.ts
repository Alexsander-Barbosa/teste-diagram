import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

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
  selector: 'app-data-form',
  templateUrl: './data-form.component.html',
  styleUrls: ['./data-form.component.scss'],
  imports:  [CommonModule, FormsModule]
})
export class DataFormComponent implements OnInit {

    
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
          label: 'Building',
          type: 'text',
          placeholder: 'Enter building name',
          required: true,
          gridColumn: 'full',
          value: ''
        },
        {
          id: 'floor',
          label: 'Floor',
          type: 'number',
          placeholder: 'Number os floors',
          required: true,
          gridColumn: 'third',
          value: ''
        },
        {
          id: 'rooms',
          label: 'Rooms',
          type: 'number',
          placeholder: 'Number of rooms',
          required: false,
          gridColumn: 'third',
          value: ''
        },
        {
          id: 'occupants',
          label: 'Number of Occupants',
          type: 'number',
          placeholder: 'Oc count',
          required: true,
          gridColumn: 'third',
          value: ''
        }
      ]
    },
    {
      stepNumber: 2,
      title: 'Contact Details',
      questions: [
        {
          id: 'contactName',
          label: 'Contact Name',
          type: 'text',
          placeholder: 'Enter contact name',
          required: true,
          gridColumn: 'full',
          value: ''
        },
        {
          id: 'email',
          label: 'Email Address',
          type: 'email',
          placeholder: 'Enter email address',
          required: true,
          gridColumn: 'half',
          value: ''
        },
        {
          id: 'phone',
          label: 'Phone Number',
          type: 'text',
          placeholder: 'Enter phone number',
          required: false,
          gridColumn: 'half',
          value: ''
        }
      ]
    },
    {
      stepNumber: 3,
      title: 'Additional Information',
      questions: [
        {
          id: 'department',
          label: 'Department',
          type: 'select',
          placeholder: 'Select department',
          required: true,
          options: ['Sales', 'Marketing', 'Engineering', 'HR', 'Finance', 'Operations'],
          gridColumn: 'half',
          value: ''
        },
        {
          id: 'startDate',
          label: 'Start Date',
          type: 'text',
          placeholder: 'MM/DD/YYYY',
          required: true,
          gridColumn: 'half',
          value: ''
        },
        {
          id: 'notes',
          label: 'Additional Notes',
          type: 'textarea',
          placeholder: 'Enter any additional information...',
          required: false,
          gridColumn: 'full',
          value: ''
        }
      ]
    },
    {
      stepNumber: 4,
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
}
