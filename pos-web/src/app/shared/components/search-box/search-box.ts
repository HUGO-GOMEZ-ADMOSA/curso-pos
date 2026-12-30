import { Component, computed, input, output, signal } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { SearchOption, SearchQuery } from '../../models/table.model';

@Component({
  selector: 'app-search-box',
  imports: [MatButtonModule],
  templateUrl: './search-box.html',
  styleUrl: './search-box.scss',
})
export class SearchBox {
  readonly options = input.required<SearchOption[]>();
  readonly searchChange = output<SearchQuery>();

  protected readonly index = signal(0);
  protected readonly text = signal('');
  protected readonly option = computed(() => this.options()[this.index()]);

  protected readonly error = computed(() => {
    const text = this.text().trim();

    if (text === '') return '';
    if (text.length < 2) return 'Escribe al menos 2 caracteres.';
    return this.option().pattern.test(text) ? '' : this.option().message;
  });

  protected submit(event: Event): void {
    event.preventDefault();
    if (this.error()) return;

    this.searchChange.emit({ filter: this.option().value, text: this.text().trim() });
  }

  protected clear(): void {
    this.text.set('');
    this.searchChange.emit({ filter: this.option().value, text: '' });
  }
}