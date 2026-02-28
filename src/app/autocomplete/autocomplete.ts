import { Component, ElementRef, ViewChild, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { fromEvent } from 'rxjs';
import { debounceTime, map, filter } from 'rxjs/operators';

@Component({
  selector: 'app-autocomplete',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './autocomplete.html',
})
export class AutocompleteComponent implements AfterViewInit {

  @ViewChild('inputBusqueda') input!: ElementRef;

  sugerencias: string[] = [];

  // Array constante
  private datos: string[] = [
    'Angular',
    'React',
    'Vue',
    'Svelte',
    'JavaScript',
    'TypeScript',
    'NodeJS',
    'RxJS',
    'Python',
    'Java',
    'CSharp',
    'Flutter'
  ];

  ngAfterViewInit() {

    fromEvent(this.input.nativeElement, 'keyup')
      .pipe(
        map((event: any) => event.target.value),
        debounceTime(200), // 🔥 tolerancia 200ms
        filter((texto: string) => texto.length >= 4) // 🔥 mínimo 4 caracteres
      )
      .subscribe((texto: string) => {
        this.sugerencias = this.datos.filter(d =>
          d.toLowerCase().includes(texto.toLowerCase())
        );
      });
  }
}