import { Component, ElementRef, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-file-upload',
  templateUrl: './file-upload.component.html',
  styleUrls: ['./file-upload.component.scss'],
  imports: [CommonModule]
})
export class FileUploadComponent {
    
    constructor(private Router: Router) {}

  @ViewChild('fileInput') fileInput!: ElementRef<HTMLInputElement>;
  
  isDragging = false;
  selectedFile: File | null = null;

  onDragOver(event: DragEvent): void {
    event.preventDefault();
    event.stopPropagation();
    this.isDragging = true;
  }

  onDragLeave(event: DragEvent): void {
    event.preventDefault();
    event.stopPropagation();
    this.isDragging = false;
  }

  onDrop(event: DragEvent): void {
    event.preventDefault();
    event.stopPropagation();
    this.isDragging = false;

    const files = event.dataTransfer?.files;
    if (files && files.length > 0) {
      this.handleFile(files[0]);
    }
  }

  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      this.handleFile(input.files[0]);
    }
  }

  handleFile(file: File): void {
    const validExtensions = ['.csv', '.xlsx', '.xls'];
    const fileExtension = file.name.substring(file.name.lastIndexOf('.')).toLowerCase();

    if (validExtensions.includes(fileExtension)) {
      this.selectedFile = file;
      console.log('Selected file:', file.name);
    } else {
      alert('Please, select a valid CSV or Excel file.');
    }
  }

  openFileSelector(): void {
    this.fileInput.nativeElement.click();
  }

  downloadTemplate(): void {
    const fileUrl = '/assets/building.jpg'; 

    const link = document.createElement('a');
    link.href = fileUrl;
    link.download = 'template.xlsx'; // nome do arquivo ao baixar
    link.click();
  }

  goToDashboard(): void {
    this.Router.navigate(['/']);
  }

  goToNextStep(): void {
    if (this.selectedFile) {
      // Aqui você pode adicionar a lógica para processar o arquivo selecionado
      console.log('Processing file:', this.selectedFile.name);
      this.Router.navigate(['/building-submission']);
    } else {
      alert('Please, select a file before proceeding.');
    }
  }
}