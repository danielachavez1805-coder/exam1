import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';

import { IonicModule } from '@ionic/angular';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: true,

  imports: [
    CommonModule,
    ReactiveFormsModule,
    IonicModule
  ]
})
export class HomePage {

  formulario: FormGroup;

  constructor(private fb: FormBuilder) {

    this.formulario = this.fb.group({

      usuario: ['', Validators.required],

      correo: [
        '',
        [
          Validators.required,
          Validators.email
        ]
      ],

      password: [
        '',
        [
          Validators.required,
          Validators.pattern(
            '^(?=.*[A-Z])(?=.*[0-9]).{8,}$'
          )
        ]
      ],

      confirmar: ['', Validators.required]

    });

  }

  registrar() {

    const pass = this.formulario.get('password')?.value;
    const confirmar = this.formulario.get('confirmar')?.value;

    if (pass !== confirmar) {

      alert('Las contraseñas no coinciden');
      return;

    }

    console.log('== USUARIO REGISTRADO ==');
    console.log(this.formulario.value);

    alert('Cuenta creada correctamente');

    this.formulario.reset();

  }

}