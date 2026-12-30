import { Component, inject, signal } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { CategoryService } from '../../services/category.service';
import { AlertService } from '../../shared/services/alert.service';

@Component({
  selector: 'app-category-manage',
  imports: [
    MatButtonModule,
    MatDialogModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    ReactiveFormsModule,
  ],
  templateUrl: './category-manage.html',
  styleUrl: './category-manage.scss',
})
export class CategoryManage {
  private readonly categoryService = inject(CategoryService);
  private readonly alert = inject(AlertService);
  private readonly dialogRef = inject<MatDialogRef<CategoryManage, boolean>>(MatDialogRef);
  private readonly fb = inject(NonNullableFormBuilder);

  protected readonly saving = signal(false);

  protected readonly form = this.fb.group({
    name: ['', [Validators.required, Validators.pattern(/\S/), Validators.maxLength(100)]],
    description: [''],
    state: [1, Validators.required],
  });

  protected save(): void {
    if (this.saving()) return;

    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const { name, description, state } = this.form.getRawValue();
    this.saving.set(true);

    this.categoryService
      .register({ name: name.trim(), description: description.trim(), state })
      .subscribe({
        next: (response) => {
          this.saving.set(false);

          if (response.isSuccess) {
            this.alert.success('Excelente', response.message);
            this.dialogRef.close(true);
          } else {
            this.alert.warn('Atención', response.message);
          }
        },
        error: () => {
          this.saving.set(false);
          this.alert.error(
            'Sin conexión',
            'No se pudo guardar la categoría. Revisa que la API y la base de datos estén encendidas.',
          );
        },
      });
  }
}