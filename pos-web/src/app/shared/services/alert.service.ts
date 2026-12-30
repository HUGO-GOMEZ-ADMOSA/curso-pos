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

  async confirm(title: string, message: string, confirmText: string): Promise<boolean> {
    const result = await Swal.fire({
      icon: 'warning',
      title,
      text: message,
      showCancelButton: true,
      focusCancel: true,
      confirmButtonText: confirmText,
      confirmButtonColor: '#b3261e',
      cancelButtonText: 'Cancelar',
      cancelButtonColor: '#5f6b76',
      width: 430,
    });

    return result.isConfirmed;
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