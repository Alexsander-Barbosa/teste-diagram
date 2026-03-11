import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

interface FormQuestion {
  id: string;
  label: string;
  type: 'text' | 'number' | 'select' | 'email' | 'textarea' | 'none';
  placeholder?: string;
  required: boolean;
  options?: string[]; // For select type
  gridColumn?: 'full' | 'half' | 'third'; // Layout control
  value: string | number;
  visibleIf?: { questionId: string; value: string | number }; // Conditional visibility
}

interface FormStep {
  stepNumber: number;
  title: string;
  questions: FormQuestion[];
}

@Component({
  selector: 'app-data-form',
  templateUrl: './companySubmission.html',
  styleUrls: ['./companySubmission.scss'],
  imports:  [CommonModule, FormsModule]
})
export class CompanySub implements OnInit {

    
  currentStep: number = 1;
  totalSteps: number = 4;

  // Easily configurable form steps with questions
  formSteps: FormStep[] = [
    {
      stepNumber: 1,
      title: 'Company Information',
      questions: [
        {
          id: 'residential_or_company',
          label: 'Are you submitting for a residential building or a company?',
          type: 'select',
          options: ['Residential', 'Company'],
          required: true,
          gridColumn: 'full',
          value: ''
        },
      ]
    },
    {
      stepNumber: 2,
      title: 'Company or Residential Details',
      questions: [
        {
          id: 'company',
          label: 'Company Name',
          type: 'text',
          placeholder: 'Enter the Company name',
          required: true,
          gridColumn: 'full',
          value: '',
          visibleIf: { questionId: 'residential_or_company', value: 'Company' }
        },
        {
          id: 'company_email',
          label: 'Company Email',
          type: 'email',
          placeholder: 'Enter the company email',
          required: true,
          gridColumn: 'half',
          value: '',
          visibleIf: { questionId: 'residential_or_company', value: 'Company' }

        },
        {
          id: 'floor',
          label: 'Wich floor is the company located?',
          type: 'number',
          placeholder: 'Enter the floor number',
          required: true,
          gridColumn: 'half',
          value: '',
          visibleIf: { questionId: 'residential_or_company', value: 'Company' }
        },
        {
          id: 'building_located',
          label: 'Where is the building located?',
          type: 'select',
          options: ['City Center', 'Suburbs', 'Rural Area'],
          required: true,
          gridColumn: 'half',
          value: '',
          visibleIf: { questionId: 'residential_or_company', value: 'Company' }
        },
        {
          id: 'industry',
          label: 'Which industry does the company belong to?',
          type: 'select',
          options: ['Technology', 'Finance', 'Healthcare', 'Manufacturing', 'Other'],
          required: true,
          gridColumn: 'half',
          value: '',
          visibleIf: { questionId: 'residential_or_company', value: 'Company' }
        },
        {
          id: 'company_attribute',
          label: 'What is the main attribute of the company?',
          type: 'select',
          options: ['Office', 'Retail', 'Industrial', 'Other'],
          required: true,
          gridColumn: 'half',
          value: '',
          visibleIf: { questionId: 'residential_or_company', value: 'Company' }
        },
        {
          id: 'number_of_employees',
          label: 'Number of Employees',
          type: 'number',
          placeholder: 'Enter the number of employees',
          required: true,
          gridColumn: 'half',
          value: '',
          visibleIf: { questionId: 'residential_or_company', value: 'Company' }
        },
       {
          id: 'appartment_name',
          label: 'Appartment Name',
          type: 'text',
          placeholder: 'Enter the appartment name',
          required: true,
          gridColumn: 'full',
          value: '',
          visibleIf: { questionId: 'residential_or_company', value: 'Residential' }
        },
        {
          id: 'appartment_number',
          label: 'Appartment Number',
          type: 'number',
          placeholder: 'Enter the appartment number',
          required: false,
          gridColumn: 'third',
          value: '',
          visibleIf: { questionId: 'residential_or_company', value: 'Residential' }
        },
        {
          id: 'building_located',
          label: 'Where is the building located?',
          type: 'select',
          options: ['City Center', 'Suburbs', 'Rural Area'],
          required: true,
          gridColumn: 'third',
          value: '',
          visibleIf: { questionId: 'residential_or_company', value: 'Residential' }
        },
        {
          id: 'appartment_floor',
          label: 'Which level is the appartment located?',
          type: 'select',
          options: ['Ground Floor', '1st Floor', '2nd Floor', '3rd Floor', '4th Floor', '5th Floor or above'],
          required: true,
          gridColumn: 'third',
          value: '',
          visibleIf: { questionId: 'residential_or_company', value: 'Residential' }
        },
      ]
    },
    {
      stepNumber: 3,
      title: 'Review & Submit',
      questions: [  
      ]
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

  getQuestionValue(id: string): string | number {
  const question = this.allFormData.find(q => q.id === id);
  return question?.value ?? '';
}

  get visibleFormData(): FormQuestion[] {
    return this.formSteps
      .flatMap(step => step.questions)
      .filter(q => this.isQuestionVisible(q));
  }

  isBuildingTypeSelected(): boolean {
    if (this.currentStep !== 1) return true; 

    const buildingType = this.currentFormStep.questions.find(
      q => q.id === 'residential_or_company'
    );

    return !!buildingType?.value;
  }


  isQuestionVisible(question: FormQuestion): boolean {

    if (!question.visibleIf) return true;

    const dependentValue = this.getQuestionValue(question.visibleIf.questionId);

    return dependentValue === question.visibleIf.value;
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
