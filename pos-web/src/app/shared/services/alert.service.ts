import { Injectable } from '@angular/core';
import Swal, { type SweetAlertIcon } from 'sweetalert2';

@Injectable({ providedIn: 'root' })
export class AlertService {
  success(title: string, message: string): void {
    this.show('success', title, message);
  }

  warn(title: string, message: string): void {
    this.show('warning', title, message);
  }

  error(title: string, message: string): void {
    this.show('error', title, message);
  }

  private show(icon: SweetAlertIcon, title: string, message: string): void {
    Swal.fire({
      icon,
      title,
      text: message,
      confirmButtonText: 'Aceptar',
      confirmButtonColor: '#16324f',
      width: 430,
    });
  }
}