import { ApplicationConfig, importProvidersFrom } from '@angular/core';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';

// 1. 1. New Angular imports for API calls
import { provideHttpClient, withInterceptors } from '@angular/common/http';

// 2. Auth0 engine imports
import { provideAuth0, authHttpInterceptorFn } from '@auth0/auth0-angular';

import { LucideAngularModule, FileText, Upload, Lock, CheckCircle2, ArrowRight } from 'lucide-angular';

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes),

    // 3. Enable the HTTP client and activate the Auth0 interceptor
    provideHttpClient(
      withInterceptors([authHttpInterceptorFn])
    ),

    // 4. Configure your Auth0 project keys
    provideAuth0({
      domain: 'COLE_SEU_DOMAIN_AQUI', // Ex: dev-xxxx.us.auth0.com
      clientId: 'COLE_SEU_CLIENT_ID_AQUI',
      
      authorizationParams: {
        // Where Auth0 redirects the user after logging in
        redirect_uri: window.location.origin, 
        
        // The AUDIENCE is CRITICAL! It tells Auth0 you want a JWT token compatible with your API.
        // It must be EXACTLY the same as the process.env.AUTH0_AUDIENCE your teammates used in the backend.
        audience: 'COLE_A_AUDIENCE_AQUI', 
      },

      // 5. The Interceptor Magic (The "Mail Carrier")
      httpInterceptor: {
        allowedList: [
          {
            uri: 'http://localhost:3000/*', 
            tokenOptions: {
              authorizationParams: {
                audience: 'COLE_A_AUDIENCE_AQUI',
              }
            }
          }
        ]
      }
    }),
    importProvidersFrom(
      LucideAngularModule.pick({ FileText, Upload, Lock, CheckCircle2, ArrowRight })
    )
  ]
};