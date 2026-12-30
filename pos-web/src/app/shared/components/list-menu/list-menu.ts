import { Component, input, output } from '@angular/core';
import { MenuItem } from '../../models/table.model';

@Component({
  selector: 'app-list-menu',
  templateUrl: './list-menu.html',
  styleUrl: './list-menu.scss',
})
export class ListMenu {
  readonly items = input.required<MenuItem[]>();
  readonly selected = input<number | null>(null);

  readonly filterChange = output<number | null>();
}