import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-directivas-demo',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './directivas-demo.html'
})
export class DirectivasDemoComponent {

  // Para ngFor
  nombres: string[] = ['Ana', 'Luis', 'Carlos', 'María'];

  // Para ngIf
  mostrarMensaje: boolean = true;

  // Para ngSwitch
  estado: string = 'cargando'; 
  // valores posibles: 'cargando', 'ok', 'error'
}