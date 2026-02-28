import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-agregar-item',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './agregar-item.html'
})
export class AgregarItemComponent {

  nuevoItem: string = '';

  @Output() itemAgregado = new EventEmitter<string>();

  agregar() {
    if (this.nuevoItem.trim() !== '') {
      this.itemAgregado.emit(this.nuevoItem);
      this.nuevoItem = '';
    }
  }
}