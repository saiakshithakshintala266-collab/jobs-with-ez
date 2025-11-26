// // import { inject } from '@angular/core';
// // import { CanActivateFn } from '@angular/router';
// // import { Router } from '@angular/router';
// // import { AuthService } from '../services/auth.service';

// // export const roleGuard = (allowedRoles: string[]) => {
// //   return () => {
// //     const authService = inject(AuthService);
// //     const router = inject(Router);
    
// //     const user = authService.getCurrentUser();
// //     if (user && allowedRoles.includes(user.role)) {
// //       return true;
// //     }
    
// //     router.navigate(['/']);
// //     return false;
// //   };
// // };

// import { CanActivateFn } from '@angular/router';
// import { inject } from '@angular/core';
// import { Router } from '@angular/router';
// import { AuthService } from '../services/auth.service';

// export const roleGuard: CanActivateFn = (route, state) => {
//   const authService = inject(AuthService);
//   const router = inject(Router);

//   const user = authService.getCurrentUser();
  
//   // Get allowed roles from route data
//   const allowedRoles = route.data?.['roles'] as string[];
  
//   if (!user) {
//     router.navigate(['/login']);
//     return false;
//   }

//   // Check if user has one of the allowed roles
//   if (allowedRoles && allowedRoles.includes(user.role)) {
//     return true;
//   }

//   // If user doesn't have required role, redirect to home
//   router.navigate(['/']);
//   return false;
// };

import { CanActivateFn } from '@angular/router';
import { inject } from '@angular/core';
import { AuthService } from '../services/auth.service';
import { Router } from '@angular/router';

export const roleGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);
  const user = authService.getCurrentUser();
  const allowedRoles = route.data?.['roles'] as string[];

  if (!user) {
    router.navigate(['/login']);
    return false;
  }

  if (allowedRoles && allowedRoles.includes(user.role)) {
    return true;
  }

  router.navigate(['/']);
  return false;
};
