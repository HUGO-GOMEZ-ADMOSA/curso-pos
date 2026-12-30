import { Component, computed, inject, signal } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { DateRange } from '../../models/table.model';

@Component({
  selector: 'app-date-filter',
  imports: [MatButtonModule, MatDialogModule],
  templateUrl: './date-filter.html',
  styleUrl: './date-filter.scss',
})
export class DateFilter {
  private readonly dialogRef = inject<MatDialogRef<DateFilter, DateRange>>(MatDialogRef);
  private readonly data = inject<DateRange>(MAT_DIALOG_DATA);

  protected readonly start = signal(this.data.start);
  protected readonly end = signal(this.data.end);

  protected readonly complete = computed(() => this.start() !== '' && this.end() !== '');
  protected readonly reversed = computed(() => this.complete() && this.end() < this.start());

  protected apply(event: Event): void {
    event.preventDefault();
    if (!this.complete() || this.reversed()) return;

    this.dialogRef.close({ start: this.start(), end: this.end() });
  }

  protected clear(): void {
    this.dialogRef.close({ start: '', end: '' });
  }
}