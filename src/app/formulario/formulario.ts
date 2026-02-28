import { Component } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
  AbstractControl,
  ValidationErrors,
  ValidatorFn
} from '@angular/forms';
import { CommonModule } from '@angular/common';

export function minimoCaracteres(min: number): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {

    if (!control.value) return null;

    return control.value.length >= min
      ? null
      : { minimoCaracteres: { requerido: min } };
  };
}

@Component({
  selector: 'app-formulario',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './formulario.html',
})
export class FormularioComponent {

  miFormulario: FormGroup;

  constructor(private fb: FormBuilder) {
    this.miFormulario = this.fb.group({
      nombre: [
        '',
        [
          Validators.required,
          minimoCaracteres(5)   // 🔥 Parametrizable
        ]
      ],
      correo: ['', Validators.required]
    });
  }

  enviar() {
    if (this.miFormulario.valid) {
      console.log(this.miFormulario.value);
      this.miFormulario.reset();
    } else {
      this.miFormulario.markAllAsTouched();
    }
  }
}