import { Routes } from '@angular/router';
import { LoginComponent } from './pages/login/login';
import { DashboardComponent } from './pages/dashboard/dashboard';
import { SubmittedErrorsComponent } from './pages/submitted/submitted';
import { BuildingSubmissionComponent } from './pages/userSub/buildingSub';
import { FileUploadComponent } from './shared/components/upload/file-upload.component';
import { BuildingSub } from './pages/buildingSubmission/buildingSubmission';
import { CompanySub } from './pages/companySubmission/companySubmission';
import { NotFoundComponent } from './pages/notFound/notFound';

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  
  // routes
  { path: 'dashboard', component: DashboardComponent },
  { path: 'submitted', component: SubmittedErrorsComponent },
  { path: 'building-submission', component: BuildingSubmissionComponent },
  { path: 'upload', component: FileUploadComponent },
  { path: 'buildingsub', component: BuildingSub },
  { path: 'notFound', component: NotFoundComponent },
  { path: 'companysub', component: CompanySub },
  { path: '**', redirectTo: 'notFound' }
];