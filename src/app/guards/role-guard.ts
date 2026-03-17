import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';

export const roleGuard: CanActivateFn = (route) => {

  const router = inject(Router);

  const role = localStorage.getItem('role');
  const expectedRole = route.data?.['role'];

  if (role === expectedRole) {
    return true;
  }

  router.navigate(['/unauthorized']); // better than login
  return false;
};