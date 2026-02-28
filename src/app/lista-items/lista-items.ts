import { Component } from '@angular/core';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { CommonModule } from '@angular/common';

import { selectItems } from '../store/items.selectors';
import { votarPositivo, votarNegativo, resetVotos } from '../store/items.actions';
import { Item } from '../store/items.state';

@Component({
  selector: 'app-lista-items',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './lista-items.html',
  styleUrl: './lista-items.css'
})
export class ListaItems {

  items$: Observable<Item[]>;

  constructor(private store: Store) {
    this.items$ = this.store.select(selectItems);
  }

  votoPositivo(id: number) {
    this.store.dispatch(votarPositivo({ id }));
  }

  votoNegativo(id: number) {
    this.store.dispatch(votarNegativo({ id }));
  }

  reset() {
    this.store.dispatch(resetVotos());
  }
}