import { Component, EventEmitter, Output } from '@angular/core';
import { FormBuilder, FormGroup, Validators, AbstractControl, ValidationErrors } from '@angular/forms';

export function validadorLongitudMinima(min: number) {
  return (control: AbstractControl): ValidationErrors | null => {
    if (control.value && control.value.length < min) {
      return { longitudInvalida: { requerido: min, actual: control.value.length } };
    }
    return null;
  };
}

@Component({
  selector: 'app-formulario',
  templateUrl: './formulario.component.html'
})
export class FormularioComponent {
  @Output() onSubmitForm = new EventEmitter<{ nombre: string; descripcion: string }>();
  
  formGroup: FormGroup;

  constructor(private fb: FormBuilder) {
    this.formGroup = this.fb.group({
      nombre: ['', [Validators.required, validadorLongitudMinima(5)]],
      descripcion: ['', [Validators.required]]
    });
  }

  enviar(): void {
    if (this.formGroup.valid) {
      this.onSubmitForm.emit(this.formGroup.value);
      this.formGroup.reset();
    }
  }
}
