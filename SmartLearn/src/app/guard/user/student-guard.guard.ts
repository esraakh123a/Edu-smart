import { CanActivateFn } from '@angular/router';
import { inject } from '@angular/core';
import { Router } from '@angular/router';

export const authLoginGuard: CanActivateFn = (route, state) => {
  const router = inject(Router);

  const userData = localStorage.getItem('user');
  if (userData) {
    const user = JSON.parse(userData);
    const role = user.role?.toLowerCase(); // تأكد إنه lowercase

    if (role === 'admin') {
      router.navigate(['/dashboard']);
    } 
    else if (role === 'student') {
      router.navigate(['/dashboard-user']);  // أو home لو عايزة
    } 
    else if (role === 'instructor') {
      router.navigate(['/instructor-dashboard']);
    } 
    else {
      router.navigate(['/unauthorized']); // fallback
    }

    return false; // يمنعه يدخل login/register
  }

  return true; // مفيش user → يكمل عادي
};
